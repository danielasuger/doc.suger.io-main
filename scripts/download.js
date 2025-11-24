const fs = require("fs");
const https = require("https");
const util = require("util");
const converter = require("swagger2openapi");

const CONVERTER_API = "https://converter.swagger.io/api/convert?url=%s";

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(
      url,
      {
        headers: {
          Accept: "application/json",
          "User-Agent": "PostmanRuntime/7.43.0", // simulate postman to avoid 403 by WAF
        },
      },
      (res) => {
        const data = [];

        res.on("data", (chunk) => {
          data.push(chunk);
        });

        res.on("end", () => {
          const buffer = Buffer.concat(data);
          const response = buffer.toString("utf-8");
          resolve(response);
        });

        res.on("error", (err) => {
          reject(err);
        });
      }
    );
  });
}

async function swagger2to3(url) {
  const target = encodeURI(url);
  const converterUrl = util.format(CONVERTER_API, target);
  const data = await fetch(converterUrl);

  // patch the response data
  return data.replaceAll("//https://", "https://");
}

async function swagger2to3WithCli(url) {
  const data = await fetch(url);
  return new Promise((resolve, reject) => {
    converter.convertStr(data, {}, (err, obj) => {
      if (err) {
        reject(err);
      } else {
        const str = JSON.stringify(obj.openapi, null, 2);
        resolve(str.replaceAll("//https://", "https://"));
      }
    });
  });
}

async function download(url, path) {
  const data = await swagger2to3WithCli(url);
  fs.writeFileSync(path, data, "utf8");
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("Usage: node convertSwagger.js <swagger2Url> <outputFileName>");
  process.exit(1);
}

const [swagger2Url, fileName] = args;
download(swagger2Url, fileName).then((r) => {
  console.log(`Downloaded to: ${fileName}`);
});

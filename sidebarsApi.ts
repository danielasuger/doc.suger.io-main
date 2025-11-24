import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  apiDocSidebar: [
    {
      type: "category",
      label: "Suger",
      link: {
        type: "generated-index",
        title: "Suger API",
      },
      items: require("./apidocs/sidebar"),
    }
  ]
};

export default sidebars;

module.exports={
  poweredByHeader:false,
  // Images keep their file names, so cache for a week. Rename a file to replace it at once.
  async headers(){return[{source:'/:file(.*\\.(?:webp|jpg|svg))',headers:[{key:'Cache-Control',value:'public, max-age=604800'}]}];},
  // One address for search engines: send www to the bare domain.
  async redirects(){return[{source:'/:path*',has:[{type:'host',value:'www.rsalaw.ca'}],destination:'https://rsalaw.ca/:path*',permanent:true}];},
};

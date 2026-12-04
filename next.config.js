module.exports={
  poweredByHeader:false,
  // One address for search engines: send www to the bare domain.
  async redirects(){return[{source:'/:path*',has:[{type:'host',value:'www.rsalaw.ca'}],destination:'https://rsalaw.ca/:path*',permanent:true}];},
};

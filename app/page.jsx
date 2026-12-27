import Home from './Home';
import {instagram,practices} from './content';
import team from './team.webp';

const name='Teman Canggih';
const url='https://temancanggih.id/';
const title='Teman Canggih | IT Consulting & Software Development';
const description='Teman Canggih develops web and mobile apps, integrates business systems and reviews cybersecurity risks. Explore our five services and meet our team.';
const image=new URL(team.src,url).href;

export const metadata={
  metadataBase:new URL(url),
  title,description,
  alternates:{canonical:url},
  openGraph:{
    type:'website',url,siteName:name,title,description,
    images:[{url:image,width:team.width,height:team.height,alt:'The Teman Canggih team'}],
  },
  twitter:{card:'summary_large_image',title,description,images:[image]},
};

const organizationId=url+'#organization';
const graph={
  '@context':'https://schema.org',
  '@graph':[
    {
      '@type':'WebSite','@id':url+'#website',name,url,
      alternateName:'temancanggih.id',inLanguage:'en',
      publisher:{'@id':organizationId},
    },
    {
      '@type':'Organization','@id':organizationId,name,url,description,
      logo:{'@type':'ImageObject',url:url+'icon.svg',width:512,height:512},
      image,sameAs:[instagram],slogan:'Think Beyond. Build Better.',
      hasOfferCatalog:{
        '@type':'OfferCatalog',name:'IT and consulting services',
        itemListElement:practices.map(({id,title,scope})=>({
          '@type':'Offer',
          itemOffered:{
            '@type':'Service',name:title,url:url+'#'+id,
            provider:{'@id':organizationId},
            description:scope.map(([,label])=>label).join(', '),
          },
        })),
      },
    },
  ],
};

export default function Page(){
  return <>
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\u003c')}}/>
    <Home/>
  </>;
}

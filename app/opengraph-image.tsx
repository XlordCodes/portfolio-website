import { ImageResponse } from 'next/og';
export const alt = 'Syed Muksid Ali B, portfolio';
export const size = {width:1200,height:630};
export const contentType = 'image/png';
export default function Image(){return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',background:'#EFE7C6',color:'#141414',padding:78,justifyContent:'center'}}><div style={{borderTop:'2px solid #3C2484',display:'flex',paddingTop:18,fontSize:28,color:'#3C2484'}}>SM / Portfolio</div><div style={{display:'flex',fontSize:86,fontWeight:700,marginTop:44}}>Syed Muksid Ali B</div><div style={{display:'flex',fontSize:31,marginTop:18}}>Backend systems &amp; applied machine learning</div></div>,size);}

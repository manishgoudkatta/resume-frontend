import React from 'react'
import MordernTemplate from './templates/ModernTemplate';
import ClassicTemplate from "./templates/ClassicTemplate";
import MinimalTemplatee from "./templates/MinimalTemplate";
import MinimalImageTemplate from "./templates/MinimalImageTemplate";

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {


  const renderTemplate =()=>{
        switch (template) {
          case "modern": {
            return <MordernTemplate data={data} accentColor={accentColor} />;
          }
          case "minimal": {
            return <MinimalTemplatee data={data} accentColor={accentColor} />;
          }
          case "minimal-image": {
            return <MinimalImageTemplate data={data} accentColor={accentColor} />;
          }
          default:
            return <ClassicTemplate data={data} accentColor={accentColor} />;
        }
  }


    return (
    <div className="w-full bg-gray-100">
      <div id="resume-preview" className={"border border-gray-200 print: shadow-noneprint:border-none " +classes}>
                {renderTemplate()}
      </div>

       
    </div>
  );
};


export default ResumePreview
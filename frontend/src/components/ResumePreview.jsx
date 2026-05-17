import { forwardRef } from 'react';
import ModernTemplate from '../templates/ModernTemplate';
import ClassicTemplate from '../templates/ClassicTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
};

const ResumePreview = forwardRef(function ResumePreview({ resume, template }, ref) {
  const Template = TEMPLATE_MAP[template] || ModernTemplate;

  return (
    <div className="preview-wrapper">
      <div ref={ref} className="resume-paper" id="resume-preview">
        <Template resume={resume} />
      </div>
    </div>
  );
});

export default ResumePreview;

import { LayoutDashboard, FileSpreadsheet, ImagePlus } from 'lucide-react';
import AnalyticalGraphic from './AnalyticalGraphic.jsx';

export default function ProjectPreviewSlot({ project }) {
  const Icon = project.previewIcon === 'layoutDashboard' ? LayoutDashboard : FileSpreadsheet;

  return (
    <div className="preview-slot">
      {project.screenshotUrl ? (
        <img
          className="preview-slot-img"
          src={project.screenshotUrl}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
        />
      ) : (
        <>
          <AnalyticalGraphic variant="preview-grid" className="preview-slot-bg-grid" />
          <div className="preview-slot-chrome">
            <span className="preview-slot-type">
              <Icon size={13} aria-hidden="true" />
              {project.previewType}
            </span>
            <span className="preview-slot-status">Screenshot Slot</span>
          </div>

          <div className="preview-slot-canvas">
            <ImagePlus size={26} aria-hidden="true" />
            <p>Ready for Real Project Screenshot</p>
            <span>{project.placeholderHint}</span>
          </div>
        </>
      )}
    </div>
  );
}

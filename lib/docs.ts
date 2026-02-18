import fs from 'fs';
import path from 'path';

export interface DocSection {
  id: string;
  title: string;
  content: string;
  subsections?: DocSection[];
}

export function getDocSections(): DocSection[] {
  const docsPath = path.join(process.cwd(), 'DOCUMENTATION.md');
  const fileContent = fs.readFileSync(docsPath, 'utf8');

  // Remove the initial title and intro if they exist (lines before first ##)
  const lines = fileContent.split('\n');
  let startIndex = 0;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('## ')) {
      startIndex = i;
      break;
    }
  }

  const content = lines.slice(startIndex).join('\n');
  
  // Split by ## headers
  // The regex looks for ## followed by space, capturing the title, then the content until the next ## or end of file
  const sections: DocSection[] = [];
  
  // Split by level 2 headers "## "
  const rawSections = ('\n' + content).split('\n## ');
  
  // Skip the empty string before the first ## if any
  for (const rawSection of rawSections) {
    if (!rawSection.trim()) continue;

    const firstLineEnd = rawSection.indexOf('\n');
    const title = rawSection.substring(0, firstLineEnd).trim();
    let sectionContent = rawSection.substring(firstLineEnd).trim();
    
    // Check for subsections (### )
    const rawSubsections = ('\n' + sectionContent).split('\n### ');
    
    // The first part is the content of the main section itself
    let mainContent = rawSubsections[0].trim();
    
    // If the split added a newline at the start of the first element due to the trick, trim it
    if (mainContent.startsWith('\n')) mainContent = mainContent.substring(1);

    const subsections: DocSection[] = [];
    const usedSubIds = new Set<string>();
    
    // Process subsections
    for (let i = 1; i < rawSubsections.length; i++) {
        const rawSub = rawSubsections[i];
        const subFirstLineEnd = rawSub.indexOf('\n');
        const subTitle = rawSub.substring(0, subFirstLineEnd).trim();
        const subContent = rawSub.substring(subFirstLineEnd).trim();
        
        let subId = subTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        
        // Ensure unique ID
        if (usedSubIds.has(subId)) {
            let counter = 1;
            while (usedSubIds.has(`${subId}-${counter}`)) {
                counter++;
            }
            subId = `${subId}-${counter}`;
        }
        usedSubIds.add(subId);
        
        subsections.push({
            id: subId,
            title: subTitle,
            content: `### ${subTitle}\n\n${subContent}` 
        });
    }

    // If we have subsections, we might want to keep them in the main content or separate them
    // unique ID generation
    let id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // If ID is "table-of-contents", skip it
    if (id === 'table-of-contents') continue;


    sections.push({
      id,
      title,
      content: `## ${title}\n\n${mainContent}`, // Re-add header for rendering
      subsections: subsections.length > 0 ? subsections : undefined
    });
  }

  return sections;
}

export function getDocSection(slug: string): DocSection | undefined {
    const sections = getDocSections();
    
    // Search top level
    const section = sections.find(s => s.id === slug);
    if (section) return section;

    // Search subsections
    for (const s of sections) {
        if (s.subsections) {
            const sub = s.subsections.find(sub => sub.id === slug);
            if (sub) return sub;
        }
    }

    return undefined;
}

// Transform your existing roadmap data to ReactFlow format
export const transformRoadmapToGraph = (recommendations) => {
  // Initialize with empty arrays to ensure we always return valid data
  const nodes = [];
  const edges = [];
  
  // Early return if no recommendations
  if (!recommendations) {
    return { nodes, edges };
  }

  // Helper function to normalize matchScore to 0-100 range
  const normalizeMatchScore = (score) => {
    if (!score && score !== 0) return 75; // Default fallback
    const num = parseFloat(score);
    if (isNaN(num)) return 75;
    
    // If score is 0-1 (decimal), multiply by 100
    if (num <= 1) return Math.round(num * 100);
    // If score is 0-100, return as-is
    if (num <= 100) return Math.round(num);
    // If somehow greater than 100, cap at 100
    return 100;
  };

  const nodeMap = new Map();

  // Add root career node
  if (recommendations.primaryCareerPaths?.[0]) {
    const rootCareer = recommendations.primaryCareerPaths[0];
    const matchScore = normalizeMatchScore(rootCareer.matchScore);
    
    const rootNode = {
      id: 'root',
      type: 'roadmapNode',
      position: { x: 0, y: 0 },
      data: {
        title: rootCareer.career || 'Career Path',
        description: `${matchScore}% Match`,
        isRoot: true,
        type: 'career'
      }
    };
    nodes.push(rootNode);
    nodeMap.set('root', rootNode);
  }

  // Process subfields from primary career path
  let nodeIdCounter = 1;
  if (recommendations.primaryCareerPaths?.[0]?.subFields && Array.isArray(recommendations.primaryCareerPaths[0].subFields)) {
    recommendations.primaryCareerPaths[0].subFields.forEach((subfield, index) => {
      const subfieldId = `subfield-${nodeIdCounter++}`;
      
      // Create subfield node
      const subfieldNode = {
        id: subfieldId,
        type: 'roadmapNode',
        position: { x: 0, y: 0 },
        data: {
          title: subfield.name || 'Subfield',
          description: subfield.description || 'No description available',
          isRoot: false,
          type: 'subfield'
        }
      };
      nodes.push(subfieldNode);
      nodeMap.set(subfieldId, subfieldNode);

      // Connect root to subfield
      edges.push({
        id: `root-${subfieldId}`,
        source: 'root',
        target: subfieldId,
        type: 'smoothstep',
        animated: false,
        style: { stroke: '#6b7280', strokeWidth: 2 }
      });

      // Process technical skills
      if (subfield.requiredSkills?.technical && Array.isArray(subfield.requiredSkills.technical)) {
        subfield.requiredSkills.technical.forEach((skill, skillIndex) => {
          const skillId = `skill-${nodeIdCounter++}`;
          
          const skillNode = {
            id: skillId,
            type: 'roadmapNode',
            position: { x: 0, y: 0 },
            data: {
              title: skill.skill || 'Skill',
              description: skill.proficiencyLevel || 'Unknown',
              isRoot: false,
              type: 'skill'
            }
          };
          nodes.push(skillNode);
          nodeMap.set(skillId, skillNode);

          // Connect subfield to skill
          edges.push({
            id: `${subfieldId}-${skillId}`,
            source: subfieldId,
            target: skillId,
            type: 'smoothstep',
            animated: false,
            style: { stroke: '#6b7280', strokeWidth: 2 }
          });

          // Process technologies for each skill
          if (skill.technologies && Array.isArray(skill.technologies) && skill.technologies.length > 0) {
            skill.technologies.forEach((tech, techIndex) => {
              const techId = `tech-${nodeIdCounter++}`;
              
              const techNode = {
                id: techId,
                type: 'roadmapNode',
                position: { x: 0, y: 0 },
                data: {
                  title: tech || 'Technology',
                  description: 'Technology',
                  isRoot: false,
                  type: 'technology'
                }
              };
              nodes.push(techNode);
              nodeMap.set(techId, techNode);

              // Connect skill to technology
              edges.push({
                id: `${skillId}-${techId}`,
                source: skillId,
                target: techId,
                type: 'smoothstep',
                animated: false,
                style: { stroke: '#6b7280', strokeWidth: 2 }
              });
            });
          }
        });
      }

      // Process soft skills
      if (subfield.requiredSkills?.softSkills && Array.isArray(subfield.requiredSkills.softSkills)) {
        subfield.requiredSkills.softSkills.forEach((softSkill, softSkillIndex) => {
          const softSkillId = `softskill-${nodeIdCounter++}`;
          
          const softSkillNode = {
            id: softSkillId,
            type: 'roadmapNode',
            position: { x: 0, y: 0 },
            data: {
              title: softSkill || 'Soft Skill',
              description: 'Soft Skill',
              isRoot: false,
              type: 'softskill'
            }
          };
          nodes.push(softSkillNode);
          nodeMap.set(softSkillId, softSkillNode);

          // Connect subfield to soft skill
          edges.push({
            id: `${subfieldId}-${softSkillId}`,
            source: subfieldId,
            target: softSkillId,
            type: 'smoothstep',
            animated: false,
            style: { stroke: '#6b7280', strokeWidth: 2 }
          });
        });
      }
    });
  }

  return { nodes, edges };
};

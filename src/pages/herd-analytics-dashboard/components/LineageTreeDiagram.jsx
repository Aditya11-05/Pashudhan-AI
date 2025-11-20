import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LineageTreeDiagram = () => {
  const [expandedNodes, setExpandedNodes] = useState(['root']);
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const lineageData = {
    root: {
      id: 'root',
      name: 'Champion Bloodlines',
      type: 'root',
      children: ['bull-001', 'bull-002', 'cow-001']
    },
    'bull-001': {
      id: 'bull-001',
      name: 'Thunder King',
      type: 'bull',
      breed: 'Holstein',
      birthDate: '2019-03-15',
      registrationId: 'HO-001234',
      geneticValue: 9.2,
      children: ['offspring-001', 'offspring-002', 'offspring-003'],
      traits: ['High Milk Production', 'Disease Resistance', 'Longevity']
    },
    'bull-002': {
      id: 'bull-002',
      name: 'Black Diamond',
      type: 'bull',
      breed: 'Angus',
      birthDate: '2018-11-22',
      registrationId: 'AN-005678',
      geneticValue: 8.7,
      children: ['offspring-004', 'offspring-005'],
      traits: ['Marbling Quality', 'Feed Efficiency', 'Docility']
    },
    'cow-001': {
      id: 'cow-001',
      name: 'Golden Belle',
      type: 'cow',
      breed: 'Jersey',
      birthDate: '2020-01-10',
      registrationId: 'JE-009876',
      geneticValue: 8.9,
      children: ['offspring-006', 'offspring-007'],
      traits: ['High Butterfat', 'Fertility', 'Calving Ease']
    },
    'offspring-001': {
      id: 'offspring-001',
      name: 'Thunder Belle',
      type: 'cow',
      breed: 'Holstein',
      birthDate: '2022-05-18',
      registrationId: 'HO-001235',
      geneticValue: 9.0,
      children: [],
      traits: ['Inherited Milk Production', 'Strong Constitution']
    },
    'offspring-002': {
      id: 'offspring-002',
      name: 'Storm Chaser',
      type: 'bull',
      breed: 'Holstein',
      birthDate: '2022-08-03',
      registrationId: 'HO-001236',
      geneticValue: 8.8,
      children: [],
      traits: ['Growth Rate', 'Muscle Development']
    },
    'offspring-003': {
      id: 'offspring-003',
      name: 'Thunder Strike',
      type: 'bull',
      breed: 'Holstein',
      birthDate: '2023-02-14',
      registrationId: 'HO-001237',
      geneticValue: 9.1,
      children: [],
      traits: ['Superior Genetics', 'Breeding Potential']
    },
    'offspring-004': {
      id: 'offspring-004',
      name: 'Diamond Princess',
      type: 'cow',
      breed: 'Angus',
      birthDate: '2022-09-12',
      registrationId: 'AN-005679',
      geneticValue: 8.5,
      children: [],
      traits: ['Maternal Ability', 'Meat Quality']
    },
    'offspring-005': {
      id: 'offspring-005',
      name: 'Black Thunder',
      type: 'bull',
      breed: 'Angus',
      birthDate: '2023-01-28',
      registrationId: 'AN-005680',
      geneticValue: 8.9,
      children: [],
      traits: ['Carcass Quality', 'Feed Conversion']
    },
    'offspring-006': {
      id: 'offspring-006',
      name: 'Golden Star',
      type: 'cow',
      breed: 'Jersey',
      birthDate: '2023-04-05',
      registrationId: 'JE-009877',
      geneticValue: 8.7,
      children: [],
      traits: ['Milk Components', 'Longevity']
    },
    'offspring-007': {
      id: 'offspring-007',
      name: 'Belle\'s Pride',
      type: 'bull',
      breed: 'Jersey',
      birthDate: '2023-06-20',
      registrationId: 'JE-009878',
      geneticValue: 8.6,
      children: [],
      traits: ['Breeding Value', 'Health Traits']
    }
  };

  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => 
      prev?.includes(nodeId) 
        ? prev?.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const getAnimalIcon = (type) => {
    switch (type) {
      case 'bull': return 'Beef';
      case 'cow': return 'Milk';
      default: return 'TreePine';
    }
  };

  const getBreedColor = (breed) => {
    switch (breed) {
      case 'Holstein': return 'bg-primary text-primary-foreground';
      case 'Angus': return 'bg-secondary text-secondary-foreground';
      case 'Jersey': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const renderNode = (nodeId, level = 0) => {
    const node = lineageData?.[nodeId];
    if (!node) return null;

    const isExpanded = expandedNodes?.includes(nodeId);
    const hasChildren = node?.children && node?.children?.length > 0;
    const isSelected = selectedAnimal === nodeId;

    return (
      <div key={nodeId} className="relative">
        <div 
          className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-agricultural ${
            isSelected 
              ? 'border-primary bg-primary/5' :'border-border hover:bg-muted/30'
          }`}
          style={{ marginLeft: `${level * 24}px` }}
          onClick={() => setSelectedAnimal(nodeId)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e?.stopPropagation();
                toggleNode(nodeId);
              }}
              className="flex items-center justify-center w-6 h-6 rounded-full bg-muted hover:bg-muted/80 transition-agricultural"
            >
              <Icon 
                name={isExpanded ? 'ChevronDown' : 'ChevronRight'} 
                size={14} 
              />
            </button>
          )}
          
          <div className="flex items-center space-x-3 flex-1">
            <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-full">
              <Icon name={getAnimalIcon(node?.type)} size={20} />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h4 className="font-medium text-foreground">{node?.name}</h4>
                {node?.breed && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBreedColor(node?.breed)}`}>
                    {node?.breed}
                  </span>
                )}
              </div>
              
              {node?.registrationId && (
                <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                  <span>ID: {node?.registrationId}</span>
                  {node?.geneticValue && (
                    <span>Genetic Value: {node?.geneticValue}/10</span>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {node?.geneticValue && (
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{node?.geneticValue}</div>
                  <div className="text-xs text-muted-foreground">Score</div>
                </div>
              )}
              <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
            </div>
          </div>
        </div>
        {isExpanded && hasChildren && (
          <div className="mt-2 space-y-2">
            {node?.children?.map(childId => renderNode(childId, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const selectedAnimalData = selectedAnimal ? lineageData?.[selectedAnimal] : null;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Genetic Lineage Tree</h2>
          <p className="text-sm text-muted-foreground">Track breeding lines and genetic inheritance</p>
        </div>
        
        <div className="flex space-x-2 mt-4 lg:mt-0">
          <Button variant="outline" size="sm" iconName="Search" iconPosition="left">
            Search Lineage
          </Button>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export Tree
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tree Structure */}
        <div className="lg:col-span-2">
          <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto">
            <div className="space-y-2">
              {renderNode('root')}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Beef" size={16} />
                <span>Bulls</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Milk" size={16} />
                <span>Cows</span>
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setExpandedNodes(['root'])}
            >
              Collapse All
            </Button>
          </div>
        </div>

        {/* Animal Details Panel */}
        <div className="space-y-4">
          <h3 className="font-semibold text-foreground">Animal Details</h3>
          
          {selectedAnimalData ? (
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                    <Icon name={getAnimalIcon(selectedAnimalData?.type)} size={24} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{selectedAnimalData?.name}</h4>
                    <p className="text-sm text-muted-foreground capitalize">{selectedAnimalData?.type}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {selectedAnimalData?.breed && (
                    <div>
                      <span className="text-sm text-muted-foreground">Breed: </span>
                      <span className="text-sm font-medium text-foreground">{selectedAnimalData?.breed}</span>
                    </div>
                  )}
                  
                  {selectedAnimalData?.birthDate && (
                    <div>
                      <span className="text-sm text-muted-foreground">Birth Date: </span>
                      <span className="text-sm font-medium text-foreground">{selectedAnimalData?.birthDate}</span>
                    </div>
                  )}
                  
                  {selectedAnimalData?.registrationId && (
                    <div>
                      <span className="text-sm text-muted-foreground">Registration: </span>
                      <span className="text-sm font-medium text-foreground">{selectedAnimalData?.registrationId}</span>
                    </div>
                  )}
                  
                  {selectedAnimalData?.geneticValue && (
                    <div>
                      <span className="text-sm text-muted-foreground">Genetic Value: </span>
                      <span className="text-sm font-medium text-foreground">{selectedAnimalData?.geneticValue}/10</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedAnimalData?.traits && (
                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-medium text-foreground mb-3">Key Traits</h5>
                  <div className="space-y-2">
                    {selectedAnimalData?.traits?.map((trait, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                        <span className="text-sm text-foreground">{trait}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" fullWidth iconName="FileText">
                  View Records
                </Button>
                <Button variant="outline" size="sm" fullWidth iconName="Heart">
                  Breeding Plan
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Icon name="MousePointer" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">Select an animal from the tree to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LineageTreeDiagram;
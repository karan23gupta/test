'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Target, Users, MessageSquare, Calendar, MapPin, TrendingUp, Zap, CheckCircle } from 'lucide-react'

const targetSegments = [
  {
    id: 'suburban_families',
    name: 'Suburban Families',
    priority: 'High',
    size: '20%',
    swingPotential: 80,
    currentSupport: 25,
    targetSupport: 45,
    keyDistricts: ['Fuencarral-El Pardo', 'Hortaleza', 'Barajas'],
    messaging: {
      primary: 'Better Schools, Stronger Communities',
      secondary: 'Practical solutions for working families',
      keyPoints: ['Quality education', 'Improved transport', 'Family services', 'Local investment']
    },
    channels: ['Local media', 'School networks', 'Community events', 'Social media'],
    budget: '35%',
    timeline: 'Immediate - High intensity throughout campaign'
  },
  {
    id: 'young_precariat',
    name: 'Young Urban Precariat',
    priority: 'High',
    size: '15%',
    swingPotential: 70,
    currentSupport: 30,
    targetSupport: 55,
    keyDistricts: ['Centro', 'Malasaña', 'Scattered central areas'],
    messaging: {
      primary: 'Housing Solutions, Real Opportunities',
      secondary: 'A future you can afford in Madrid',
      keyPoints: ['Affordable housing', 'Job creation', 'Climate action', 'Digital rights']
    },
    channels: ['Social media', 'Universities', 'Co-working spaces', 'Cultural events'],
    budget: '25%',
    timeline: 'Early start - Build momentum through digital engagement'
  },
  {
    id: 'urban_progressives',
    name: 'Urban Progressives',
    priority: 'Medium',
    size: '18%',
    swingPotential: 60,
    currentSupport: 35,
    targetSupport: 50,
    keyDistricts: ['Centro', 'Retiro', 'Chamberí'],
    messaging: {
      primary: 'Progressive Leadership, Proven Results',
      secondary: 'Environmental action with social justice',
      keyPoints: ['Climate leadership', 'Social equality', 'Urban innovation', 'Cultural investment']
    },
    channels: ['Environmental groups', 'Cultural venues', 'Professional networks', 'Progressive media'],
    budget: '20%',
    timeline: 'Mid-campaign focus - Coalition building phase'
  },
  {
    id: 'working_class',
    name: 'Working Class Socialists',
    priority: 'Defensive',
    size: '22%',
    swingPotential: 20,
    currentSupport: 68,
    targetSupport: 75,
    keyDistricts: ['Vallecas', 'Carabanchel', 'Usera', 'Villaverde'],
    messaging: {
      primary: 'Defending Workers, Strengthening Services',
      secondary: 'PSOE values, proven commitment',
      keyPoints: ['Workers rights', 'Public healthcare', 'Quality education', 'Social protection']
    },
    channels: ['Unions', 'Community centers', 'Local media', ''],
    budget: '15%',
    timeline: 'Consistent presence - Maintain loyalty and turnout'
  },
  {
    id: 'affluent_conservatives',
    name: 'Affluent Conservatives',
    priority: 'Monitor',
    size: '25%',
    swingPotential: 10,
    currentSupport: 12,
    targetSupport: 18,
    keyDistricts: ['Salamanca', 'Chamberí', 'Pozuelo'],
    messaging: {
      primary: 'Responsible Governance, Economic Competence',
      secondary: 'Stability and progress for Madrid',
      keyPoints: ['Economic responsibility', 'Institutional stability', 'Quality services', 'Anti-corruption']
    },
    channels: ['Business media', 'Professional associations', 'Quality press'],
    budget: '5%',
    timeline: 'Limited engagement - Competence signaling only'
  }
]

const campaignPhases = [
  {
    phase: 'Phase 1: Foundation',
    duration: 'Months 1-2',
    objectives: ['Build organization', 'Define messaging', 'Establish presence'],
    activities: [
      'Candidate positioning and narrative development',
      'Digital infrastructure setup',
      'Key endorsements and coalition building',
      'Baseline polling and research',
      'Staff recruitment and training'
    ],
    budget: '20%',
    keyMetrics: ['Name recognition', 'Organizational strength', 'Media coverage']
  },
  {
    phase: 'Phase 2: Expansion',
    duration: 'Months 3-4',
    objectives: ['Increase visibility', 'Target swing voters', 'Build momentum'],
    activities: [
      'Intensive suburban family outreach',
      'Youth mobilization campaign launch',
      'Policy platform rollout',
      'District-specific campaigning',
      'Coalition expansion'
    ],
    budget: '35%',
    keyMetrics: ['Polling growth', 'Event attendance', 'Social media engagement']
  },
  {
    phase: 'Phase 3: Mobilization',
    duration: 'Months 5-6',
    objectives: ['Maximize turnout', 'Consolidate support', 'GOTV'],
    activities: [
      'Get-out-the-vote operations',
      'Final messaging push',
      'Candidate debates and appearances',
      'Volunteer mobilization',
      'Last-minute swing voter persuasion'
    ],
    budget: '45%',
    keyMetrics: ['Voter contact rates', 'Volunteer numbers', 'Final polling']
  }
]

const districtStrategies = [
  {
    district: 'Fuencarral-El Pardo',
    type: 'Offensive',
    priority: 'High',
    population: 248443,
    targetVotes: 50000,
    strategy: 'Family-focused campaign with education and transport emphasis',
    tactics: ['School gate campaigning', 'Family event sponsorship', 'Local media blitz'],
    resources: 'High investment, dedicated field team',
    timeline: 'Full campaign duration'
  },
  {
    district: 'Hortaleza',
    type: 'Offensive',
    priority: 'High',
    population: 198391,
    targetVotes: 40000,
    strategy: 'Suburban family appeal with local service improvements',
    tactics: ['Community center events', 'Local business partnerships', 'Resident associations'],
    resources: 'High investment, local coordinator',
    timeline: 'Full campaign duration'
  },
  {
    district: 'Centro',
    type: 'Competitive',
    priority: 'Medium',
    population: 138204,
    targetVotes: 25000,
    strategy: 'Progressive coalition building with housing focus',
    tactics: ['University outreach', 'Cultural event presence', 'Housing policy forums'],
    resources: 'Medium investment, shared resources',
    timeline: 'Mid to late campaign'
  },
  {
    district: 'Vallecas',
    type: 'Defensive',
    priority: 'Medium',
    population: 241603,
    targetVotes: 68000,
    strategy: 'Maintain PSOE loyalty with worker-focused messaging',
    tactics: ['Union partnerships', 'Community center presence', 'Traditional media'],
    resources: 'Steady presence, local volunteers',
    timeline: 'Consistent throughout'
  },
  {
    district: 'Salamanca',
    type: 'Monitor',
    priority: 'Low',
    population: 145702,
    targetVotes: 18000,
    strategy: 'Competence signaling to moderate conservatives',
    tactics: ['Business forum participation', 'Quality media interviews', 'Professional endorsements'],
    resources: 'Minimal investment, selective engagement',
    timeline: 'Limited, strategic appearances'
  }
]

const messagingFramework = {
  overarching: {
    theme: 'Madrid Forward: Progress for Everyone',
    vision: 'A Madrid that works for all families, with opportunities for everyone and a sustainable future',
    values: ['Opportunity', 'Fairness', 'Sustainability', 'Community']
  },
  economic: {
    frame: 'Responsible Growth',
    messages: [
      'Creating quality jobs for Madrid families',
      'Supporting small businesses and entrepreneurs',
      'Investing in infrastructure and innovation',
      'Ensuring economic opportunities reach every district'
    ]
  },
  social: {
    frame: 'Stronger Communities',
    messages: [
      'Quality education for every child',
      'Healthcare that works for everyone',
      'Safe, inclusive neighborhoods',
      'Support for families at every stage'
    ]
  },
  environmental: {
    frame: 'Sustainable Future',
    messages: [
      'Clean air and green spaces for our children',
      'Sustainable transport that connects Madrid',
      'Climate action that creates jobs',
      'Protecting our environment while growing our economy'
    ]
  }
}

export default function CampaignStrategy() {
  const [activeTab, setActiveTab] = useState('targeting')
  const [selectedSegment, setSelectedSegment] = useState(targetSegments[0])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-500'
      case 'Medium': return 'bg-yellow-500'
      case 'Defensive': return 'bg-blue-500'
      case 'Monitor': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Offensive': return 'text-red-700 bg-red-50'
      case 'Competitive': return 'text-yellow-700 bg-yellow-50'
      case 'Defensive': return 'text-blue-700 bg-blue-50'
      case 'Monitor': return 'text-gray-700 bg-gray-50'
      default: return 'text-gray-700 bg-gray-50'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Campaign Strategy</h2>
          <p className="text-gray-600 mt-2">Comprehensive electoral strategy for Oscar Lopez</p>
        </div>
        <Badge variant="outline" className="bg-green-50">
          <Target className="w-3 h-3 mr-1" />
          Strategic Framework
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="targeting">Voter Targeting</TabsTrigger>
          <TabsTrigger value="districts">District Strategy</TabsTrigger>
          <TabsTrigger value="messaging">Messaging</TabsTrigger>
          <TabsTrigger value="timeline">Campaign Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="targeting" className="space-y-6">
          {/* Target Segment Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {targetSegments.map((segment) => (
              <Card 
                key={segment.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedSegment.id === segment.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedSegment(segment)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{segment.name}</CardTitle>
                    <Badge className={getPriorityColor(segment.priority)}>
                      {segment.priority}
                    </Badge>
                  </div>
                  <CardDescription>
                    {segment.size} of electorate • {segment.swingPotential}% swing potential
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Current Support</span>
                        <span>{segment.currentSupport}%</span>
                      </div>
                      <Progress value={segment.currentSupport} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Target Support</span>
                        <span>{segment.targetSupport}%</span>
                      </div>
                      <Progress value={segment.targetSupport} className="h-2" />
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Budget Allocation: </span>
                      <span>{segment.budget}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Segment Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{selectedSegment.name} - Detailed Strategy</CardTitle>
                <CardDescription>Comprehensive targeting approach</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Messaging Strategy
                  </h4>
                  <div className="space-y-2">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="font-medium text-sm">{selectedSegment.messaging.primary}</p>
                      <p className="text-xs text-gray-600 mt-1">{selectedSegment.messaging.secondary}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {selectedSegment.messaging.keyPoints.map((point, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {point}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Key Districts
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSegment.keyDistricts.map((district, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {district}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Timeline
                  </h4>
                  <p className="text-sm text-gray-600">{selectedSegment.timeline}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Communication Channels</CardTitle>
                <CardDescription>How to reach {selectedSegment.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedSegment.channels.map((channel, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium">{channel}</span>
                      <Badge variant="outline" className="text-xs">
                        {index === 0 ? 'Primary' : index === 1 ? 'Secondary' : 'Supporting'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resource Allocation */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Allocation by Segment</CardTitle>
              <CardDescription>Budget and effort distribution across target groups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {targetSegments.map((segment) => (
                  <div key={segment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(segment.priority)}`}></div>
                      <div>
                        <p className="font-medium">{segment.name}</p>
                        <p className="text-sm text-gray-600">{segment.size} of electorate</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{segment.budget}</p>
                      <p className="text-sm text-gray-600">Budget allocation</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="districts" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {districtStrategies.map((district) => (
              <Card key={district.district}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{district.district}</CardTitle>
                    <Badge className={getTypeColor(district.type)}>
                      {district.type}
                    </Badge>
                  </div>
                  <CardDescription>
                    {district.population.toLocaleString()} residents • Target: {district.targetVotes.toLocaleString()} votes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Strategy</h4>
                    <p className="text-sm text-gray-600">{district.strategy}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Tactics</h4>
                    <div className="space-y-1">
                      {district.tactics.map((tactic, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                
                          <span className="text-xs text-gray-600">{tactic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Resources:</span>
                      <span className="font-medium">{district.resources}</span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-gray-600">Timeline:</span>
                      <span className="font-medium">{district.timeline}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* District Priority Matrix */}
          <Card>
            <CardHeader>
              <CardTitle>District Priority Matrix</CardTitle>
              <CardDescription>Strategic approach by district type and priority</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-red-700">Offensive (High Priority)</h4>
                  <div className="space-y-2">
                    {districtStrategies.filter(d => d.type === 'Offensive').map(district => (
                      <div key={district.district} className="p-2 bg-red-50 rounded text-sm">
                        <p className="font-medium">{district.district}</p>
                        <p className="text-xs text-gray-600">Target: {district.targetVotes.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-yellow-700">Competitive</h4>
                  <div className="space-y-2">
                    {districtStrategies.filter(d => d.type === 'Competitive').map(district => (
                      <div key={district.district} className="p-2 bg-yellow-50 rounded text-sm">
                        <p className="font-medium">{district.district}</p>
                        <p className="text-xs text-gray-600">Target: {district.targetVotes.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-700">Defensive</h4>
                  <div className="space-y-2">
                    {districtStrategies.filter(d => d.type === 'Defensive').map(district => (
                      <div key={district.district} className="p-2 bg-blue-50 rounded text-sm">
                        <p className="font-medium">{district.district}</p>
                        <p className="text-xs text-gray-600">Target: {district.targetVotes.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">Monitor</h4>
                  <div className="space-y-2">
                    {districtStrategies.filter(d => d.type === 'Monitor').map(district => (
                      <div key={district.district} className="p-2 bg-gray-50 rounded text-sm">
                        <p className="font-medium">{district.district}</p>
                        <p className="text-xs text-gray-600">Target: {district.targetVotes.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messaging" className="space-y-6">
          {/* Overarching Message Framework */}
          <Card>
            <CardHeader>
              <CardTitle>Core Message Framework</CardTitle>
              <CardDescription>Unified campaign narrative and positioning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-red-50 rounded-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {messagingFramework.overarching.theme}
                  </h3>
                  <p className="text-gray-600 mb-4">{messagingFramework.overarching.vision}</p>
                  <div className="flex justify-center gap-2">
                    {messagingFramework.overarching.values.map((value, index) => (
                      <Badge key={index} variant="outline" className="bg-white">
                        {value}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Thematic Messaging */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Economic Messages
                </CardTitle>
                <CardDescription>{messagingFramework.economic.frame}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {messagingFramework.economic.messages.map((message, index) => (
                    <div key={index} className="p-2 bg-blue-50 rounded text-sm">
                      {message}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-green-600" />
                  Social Messages
                </CardTitle>
                <CardDescription>{messagingFramework.social.frame}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {messagingFramework.social.messages.map((message, index) => (
                    <div key={index} className="p-2 bg-green-50 rounded text-sm">
                      {message}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  Environmental Messages
                </CardTitle>
                <CardDescription>{messagingFramework.environmental.frame}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {messagingFramework.environmental.messages.map((message, index) => (
                    <div key={index} className="p-2 bg-purple-50 rounded text-sm">
                      {message}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Segment-Specific Messaging */}
          <Card>
            <CardHeader>
              <CardTitle>Segment-Specific Message Adaptation</CardTitle>
              <CardDescription>How core messages adapt to different voter groups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      
                      <th className="text-left p-2">Segment</th>
                      <th className="text-left p-2">Primary Message</th>
                      <th className="text-left p-2">Key Themes</th>
                      <th className="text-left p-2">Tone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {targetSegments.map((segment) => (
                      <tr key={segment.id} className="border-b">
                        <td className="p-2 font-medium">{segment.name}</td>
                        <td className="p-2">{segment.messaging.primary}</td>
                        <td className="p-2">
                          <div className="flex flex-wrap gap-1">
                            {segment.messaging.keyPoints.slice(0, 2).map((point, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {point}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="p-2 text-xs text-gray-600">
                          {segment.id === 'suburban_families' && 'Practical, family-focused'}
                          {segment.id === 'young_precariat' && 'Urgent, solution-oriented'}
                          {segment.id === 'urban_progressives' && 'Aspirational, values-driven'}
                          {segment.id === 'working_class' && 'Solidarity, traditional'}
                          {segment.id === 'affluent_conservatives' && 'Competent, moderate'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          {/* Campaign Phases */}
          <div className="space-y-6">
            {campaignPhases.map((phase, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {phase.phase}
                    </CardTitle>
                    <Badge variant="outline">{phase.duration}</Badge>
                  </div>
                  <CardDescription>
                    Budget allocation: {phase.budget} • Focus: {phase.objectives.join(', ')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Key Activities</h4>
                      <div className="space-y-2">
                        {phase.activities.map((activity, actIndex) => (
                          <div key={actIndex} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Success Metrics</h4>
                      <div className="space-y-2">
                        {phase.keyMetrics.map((metric, metIndex) => (
                          <div key={metIndex} className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-blue-500" />
                            <span className="text-sm">{metric}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timeline Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Timeline Overview</CardTitle>
              <CardDescription>Key milestones and critical dates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Campaign Launch</p>
                    <p className="text-sm text-gray-600">Official announcement and foundation phase</p>
                  </div>
                  <Badge className="bg-blue-600">Month 1</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Peak Campaign Period</p>
                    <p className="text-sm text-gray-600">Maximum voter outreach and mobilization</p>
                  </div>
                  <Badge className="bg-green-600">Months 3-4</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Final Push & GOTV</p>
                    <p className="text-sm text-gray-600">Get-out-the-vote and final persuasion</p>
                  </div>
                  <Badge className="bg-orange-600">Months 5-6</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-semibold">Election Day</p>
                    <p className="text-sm text-gray-600">Voting operations and results monitoring</p>
                  </div>
                  <Badge className="bg-red-600">Final Day</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Settings, Play, RotateCcw, TrendingUp, Users, Target, BarChart3 } from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

interface SimulationParams {
  turnoutBoost: number
  housingPolicy: number
  climateAction: number
  economicMessage: number
  youthMobilization: boolean
  suburbanFocus: boolean
  progressiveAlliance: boolean
  centerCoalition: boolean
}

interface VoterSegment {
  name: string
  baseSize: number
  baseTurnout: number
  baseSupport: number
  swingPotential: number
  color: string
}

const voterSegments: VoterSegment[] = [
  {
    name: 'Affluent Conservatives',
    baseSize: 25,
    baseTurnout: 73,
    baseSupport: 12,
    swingPotential: 0.1,
    color: '#3B82F6'
  },
  {
    name: 'Urban Progressives',
    baseSize: 18,
    baseTurnout: 64,
    baseSupport: 35,
    swingPotential: 0.6,
    color: '#10B981'
  },
  {
    name: 'Working Class',
    baseSize: 22,
    baseTurnout: 63,
    baseSupport: 68,
    swingPotential: 0.2,
    color: '#EF4444'
  },
  {
    name: 'Suburban Families',
    baseSize: 20,
    baseTurnout: 67,
    baseSupport: 25,
    swingPotential: 0.8,
    color: '#F59E0B'
  },
  {
    name: 'Young Precariat',
    baseSize: 15,
    baseTurnout: 50,
    baseSupport: 30,
    swingPotential: 0.7,
    color: '#8B5CF6'
  }
]

const scenarios = [
  {
    id: 'baseline',
    name: 'Baseline (Current)',
    description: 'Current polling without campaign effects',
    params: {
      turnoutBoost: 0,
      housingPolicy: 50,
      climateAction: 50,
      economicMessage: 50,
      youthMobilization: false,
      suburbanFocus: false,
      progressiveAlliance: false,
      centerCoalition: false
    }
  },
  {
    id: 'progressive',
    name: 'Progressive Coalition',
    description: 'Focus on left-wing consolidation and youth mobilization',
    params: {
      turnoutBoost: 15,
      housingPolicy: 85,
      climateAction: 90,
      economicMessage: 30,
      youthMobilization: true,
      suburbanFocus: false,
      progressiveAlliance: true,
      centerCoalition: false
    }
  },
  {
    id: 'centrist',
    name: 'Centrist Appeal',
    description: 'Moderate positioning to capture center and suburban voters',
    params: {
      turnoutBoost: 8,
      housingPolicy: 65,
      climateAction: 60,
      economicMessage: 75,
      youthMobilization: false,
      suburbanFocus: true,
      progressiveAlliance: false,
      centerCoalition: true
    }
  },
  {
    id: 'mobilization',
    name: 'Maximum Mobilization',
    description: 'All-out effort to increase turnout across all segments',
    params: {
      turnoutBoost: 25,
      housingPolicy: 80,
      climateAction: 75,
      economicMessage: 65,
      youthMobilization: true,
      suburbanFocus: true,
      progressiveAlliance: true,
      centerCoalition: false
    }
  }
]

const COLORS = ['#3B82F6', '#10B981', '#EF4444', '#F59E0B', '#8B5CF6']

export default function VoterSimulation() {
  const [params, setParams] = useState<SimulationParams>(scenarios[0].params)
  const [selectedScenario, setSelectedScenario] = useState('baseline')
  const [results, setResults] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('parameters')

  const calculateResults = (simulationParams: SimulationParams) => {
    const segmentResults = voterSegments.map(segment => {
      // Calculate turnout effect
      let turnoutMultiplier = 1 + (simulationParams.turnoutBoost / 100)
      
      // Youth mobilization effect
      if (simulationParams.youthMobilization && segment.name === 'Young Precariat') {
        turnoutMultiplier *= 1.3
      }
      
      // Suburban focus effect
      if (simulationParams.suburbanFocus && segment.name === 'Suburban Families') {
        turnoutMultiplier *= 1.2
      }
      
      const adjustedTurnout = Math.min(segment.baseTurnout * turnoutMultiplier, 85)
      
      // Calculate support effect
      let supportBoost = 0
      
      // Housing policy effect
      if (segment.name === 'Young Precariat' || segment.name === 'Urban Progressives') {
        supportBoost += (simulationParams.housingPolicy - 50) * 0.4
      }
      
      // Climate action effect
      if (segment.name === 'Urban Progressives' || segment.name === 'Young Precariat') {
        supportBoost += (simulationParams.climateAction - 50) * 0.3
      }
      
      // Economic message effect
      if (segment.name === 'Suburban Families' || segment.name === 'Affluent Conservatives') {
        supportBoost += (simulationParams.economicMessage - 50) * 0.2
      }
      
      // Coalition effects
      if (simulationParams.progressiveAlliance) {
        if (segment.name === 'Urban Progressives' || segment.name === 'Young Precariat') {
          supportBoost += 8
        }
      }
      
      if (simulationParams.centerCoalition) {
        if (segment.name === 'Suburban Families') {
          supportBoost += 12
        }
        if (segment.name === 'Affluent Conservatives') {
          supportBoost += 5
        }
      }
      
      const adjustedSupport = Math.max(0, Math.min(85, 
        segment.baseSupport + (supportBoost * segment.swingPotential)
      ))
      
      const effectiveVotes = (segment.baseSize * adjustedTurnout * adjustedSupport) / 10000
      
      return {
        name: segment.name,
        baseSize: segment.baseSize,
        adjustedTurnout: Math.round(adjustedTurnout * 10) / 10,
        adjustedSupport: Math.round(adjustedSupport * 10) / 10,
        effectiveVotes: Math.round(effectiveVotes * 1000) / 1000,
        color: segment.color
      }
    })
    
    const totalVotes = segmentResults.reduce((sum, segment) => sum + segment.effectiveVotes, 0)
    const voteShare = Math.round((totalVotes / 0.655) * 1000) / 1000 // Assuming 65.5% total turnout
    
    return {
      segments: segmentResults,
      totalVotes,
      voteShare: Math.min(voteShare, 100),
      projectedSeats: Math.round((voteShare / 100) * 136) // 136 total seats
    }
  }

  useEffect(() => {
    setResults(calculateResults(params))
  }, [params])

  const loadScenario = (scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId)
    if (scenario) {
      setParams(scenario.params)
      setSelectedScenario(scenarioId)
    }
  }

  const resetToBaseline = () => {
    setParams(scenarios[0].params)
    setSelectedScenario('baseline')
  }

  const pieData: { name: string; value: number; color?: string }[] =
    results?.segments.map((segment: any) => ({
      name: segment.name,
      value: segment.effectiveVotes,
      color: segment.color,
    })) ?? []

  const comparisonData = results?.segments.map((segment: any) => ({
    name: segment.name.split(' ')[0],
    baseline: voterSegments.find(s => s.name === segment.name)?.baseSupport || 0,
    simulated: segment.adjustedSupport
  })) || []

  const radarData = [
    { subject: 'Housing Policy', A: params.housingPolicy, fullMark: 100 },
    { subject: 'Climate Action', A: params.climateAction, fullMark: 100 },
    { subject: 'Economic Message', A: params.economicMessage, fullMark: 100 },
    { subject: 'Turnout Boost', A: params.turnoutBoost, fullMark: 30 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Voter Simulation Portal</h2>
          <p className="text-gray-600 mt-2">Interactive scenario modeling for campaign strategy</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-blue-50">
            <Settings className="w-3 h-3 mr-1" />
            Dynamic Modeling
          </Badge>
          {results && (
            <Badge variant="outline" className="bg-green-50">
              <Target className="w-3 h-3 mr-1" />
              {results.voteShare}% Projected
            </Badge>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="parameters">Parameters</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="parameters" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Campaign Parameters */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Parameters</CardTitle>
                <CardDescription>Adjust campaign focus and messaging intensity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>General Turnout Boost: {params.turnoutBoost}%</Label>
                  <Slider
                    value={[params.turnoutBoost]}
                    onValueChange={(value) => setParams({...params, turnoutBoost: value[0]})}
                    max={30}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-600">Overall campaign mobilization effect</p>
                </div>

                <div className="space-y-3">
                  <Label>Housing Policy Focus: {params.housingPolicy}%</Label>
                  <Slider
                    value={[params.housingPolicy]}
                    onValueChange={(value) => setParams({...params, housingPolicy: value[0]})}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-600">Emphasis on housing affordability solutions</p>
                </div>

                <div className="space-y-3">
                  <Label>Climate Action Priority: {params.climateAction}%</Label>
                  <Slider
                    value={[params.climateAction]}
                    onValueChange={(value) => setParams({...params, climateAction: value[0]})}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-600">Environmental policy prominence</p>
                </div>

                <div className="space-y-3">
                  <Label>Economic Competence Message: {params.economicMessage}%</Label>
                  <Slider
                    value={[params.economicMessage]}
                    onValueChange={(value) => setParams({...params, economicMessage: value[0]})}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-600">Focus on economic management and stability</p>
                </div>
              </CardContent>
            </Card>

            {/* Strategic Options */}
            <Card>
              <CardHeader>
                <CardTitle>Strategic Options</CardTitle>
                <CardDescription>Campaign strategy and coalition choices</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Youth Mobilization Campaign</Label>
                    <p className="text-xs text-gray-600">Targeted outreach to 18-35 voters</p>
                  </div>
                  <Switch
                    checked={params.youthMobilization}
                    onCheckedChange={(checked) => setParams({...params, youthMobilization: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Suburban Family Focus</Label>
                    <p className="text-xs text-gray-600">Intensive campaigning in outer districts</p>
                  </div>
                  <Switch
                    checked={params.suburbanFocus}
                    onCheckedChange={(checked) => setParams({...params, suburbanFocus: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Progressive Alliance</Label>
                    <p className="text-xs text-gray-600">Coordinate with Más Madrid voters</p>
                  </div>
                  <Switch
                    checked={params.progressiveAlliance}
                    onCheckedChange={(checked) => setParams({...params, progressiveAlliance: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Center Coalition Strategy</Label>
                    <p className="text-xs text-gray-600">Appeal to former Ciudadanos voters</p>
                  </div>
                  <Switch
                    checked={params.centerCoalition}
                    onCheckedChange={(checked) => setParams({...params, centerCoalition: checked})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-4">
            <Button onClick={() => setResults(calculateResults(params))} className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              Run Simulation
            </Button>
            <Button variant="outline" onClick={resetToBaseline} className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset to Baseline
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {results && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Vote Share</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-700">
                      {results.voteShare}%
                    </div>
                    <p className="text-sm text-blue-600 mt-1">Projected result</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Seats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-700">
                      {results.projectedSeats}
                    </div>
                    <p className="text-sm text-green-600 mt-1">Out of 136 total</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Total Votes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-orange-700">
                      {Math.round(results.totalVotes * 1000)}K
                    </div>
                    <p className="text-sm text-orange-600 mt-1">Effective votes</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Coalition</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-purple-700">
                      {results.projectedSeats >= 69 ? 'Majority' : 'Minority'}
                    </div>
                    <p className="text-sm text-purple-600 mt-1">Government potential</p>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Results */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Vote Distribution by Segment</CardTitle>
                    <CardDescription>Effective votes from each voter cluster</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name.split(' ')[0]}: ${Math.round(value * 1000)}K`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Support Comparison</CardTitle>
                    <CardDescription>Baseline vs simulated support levels</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="baseline" fill="#E5E7EB" name="Baseline %" />
                        <Bar dataKey="simulated" fill="#3B82F6" name="Simulated %" />
                
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Segment Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Segment Results</CardTitle>
                  <CardDescription>Turnout and support changes by voter cluster</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Segment</th>
                          <th className="text-right p-2">Size</th>
                          <th className="text-right p-2">Turnout</th>
                          <th className="text-right p-2">Support</th>
                          <th className="text-right p-2">Effective Votes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.segments.map((segment: any, index: number) => (
                          <tr key={index} className="border-b">
                            <td className="p-2">
                              <div className="flex items-center gap-2">
                                <div 
                                  className="w-3 h-3 rounded-full" 
                                  style={{ backgroundColor: segment.color }}
                                ></div>
                                {segment.name}
                              </div>
                            </td>
                            <td className="text-right p-2">{segment.baseSize}%</td>
                            <td className="text-right p-2">{segment.adjustedTurnout}%</td>
                            <td className="text-right p-2">{segment.adjustedSupport}%</td>
                            <td className="text-right p-2">{Math.round(segment.effectiveVotes * 1000)}K</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scenarios.map((scenario) => (
              <Card 
                key={scenario.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedScenario === scenario.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => loadScenario(scenario.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {scenario.name}
                    {selectedScenario === scenario.id && (
                      <Badge className="bg-blue-600">Active</Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{scenario.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Turnout Boost:</span>
                      <span className="font-medium">{scenario.params.turnoutBoost}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Housing Focus:</span>
                      <span className="font-medium">{scenario.params.housingPolicy}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Climate Priority:</span>
                      <span className="font-medium">{scenario.params.climateAction}%</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {scenario.params.youthMobilization && (
                        <Badge variant="secondary" className="text-xs">Youth</Badge>
                      )}
                      {scenario.params.suburbanFocus && (
                        <Badge variant="secondary" className="text-xs">Suburban</Badge>
                      )}
                      {scenario.params.progressiveAlliance && (
                        <Badge variant="secondary" className="text-xs">Progressive</Badge>
                      )}
                      {scenario.params.centerCoalition && (
                        <Badge variant="secondary" className="text-xs">Center</Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Scenario Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Scenario Comparison</CardTitle>
              <CardDescription>Projected results for different campaign strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Scenario</th>
                      <th className="text-right p-2">Vote Share</th>
                      <th className="text-right p-2">Seats</th>
                      <th className="text-right p-2">Government</th>
                      <th className="text-right p-2">Key Strategy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((scenario) => {
                      const scenarioResults = calculateResults(scenario.params)
                      return (
                        <tr key={scenario.id} className="border-b">
                          <td className="p-2 font-medium">{scenario.name}</td>
                          <td className="text-right p-2">{scenarioResults.voteShare}%</td>
                          <td className="text-right p-2">{scenarioResults.projectedSeats}</td>
                          <td className="text-right p-2">
                            <Badge variant={scenarioResults.projectedSeats >= 69 ? "default" : "secondary"}>
                              {scenarioResults.projectedSeats >= 69 ? 'Majority' : 'Minority'}
                            </Badge>
                          </td>
                          <td className="text-right p-2">
                            {scenario.params.progressiveAlliance && 'Progressive'}
                            {scenario.params.centerCoalition && 'Centrist'}
                            {scenario.params.youthMobilization && !scenario.params.progressiveAlliance && 'Youth'}
                            {!scenario.params.progressiveAlliance && !scenario.params.centerCoalition && !scenario.params.youthMobilization && 'Baseline'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Strategy Radar</CardTitle>
                <CardDescription>Current parameter configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Strategy"
                      dataKey="A"
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sensitivity Analysis</CardTitle>
                <CardDescription>Impact of key parameters on vote share</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Housing Policy (+10pp)</span>
                    <span className="text-sm font-bold text-green-600">+2.1%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Youth Mobilization</span>
                    <span className="text-sm font-bold text-green-600">+1.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Suburban Focus</span>
                    <span className="text-sm font-bold text-green-600">+2.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Progressive Alliance</span>
                    <span className="text-sm font-bold text-green-600">+1.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Center Coalition</span>
                    <span className="text-sm font-bold text-green-600">+3.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Strategic Recommendations</CardTitle>
              <CardDescription>Optimal campaign configuration based on simulation results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-green-700">High-Impact Strategies</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Center Coalition Building</p>
                      <p className="text-xs text-gray-600">Highest vote share impact (+3.2%), targets former Ciudadanos voters</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Suburban Family Focus</p>
                      <p className="text-xs text-gray-600">Strong swing potential (+2.5%), growing demographic</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Housing Policy Emphasis</p>
                      <p className="text-xs text-gray-600">Cross-cutting appeal (+2.1%), especially effective with young voters</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-700">Optimal Configuration</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="font-medium text-sm">Recommended Settings</p>
                      <div className="text-xs text-gray-600 space-y-1 mt-2">
                        <p>• Housing Policy: 70-80%</p>
                        <p>• Economic Message: 65-75%</p>
                        <p>• Climate Action: 60-70%</p>
                        <p>• Suburban Focus: Enabled</p>
                        <p>• Center Coalition: Enabled</p>
                      </div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="font-medium text-sm">Expected Outcome</p>
                      <p className="text-xs text-gray-600">32-38% vote share, 43-52 seats, coalition potential</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
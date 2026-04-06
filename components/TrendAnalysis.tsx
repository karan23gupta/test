'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TrendingUp, TrendingDown, Users, BarChart3, Calendar, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, ComposedChart } from 'recharts'

const electoralTrends = [
  {
    year: 2015,
    PP: 33.1,
    PSOE: 25.2,
    Podemos: 12.8,
    IU: 6.1,
    Ciudadanos: 6.0,
    Vox: 0,
    MasMadrid: 0,
    turnout: 71.5,
    totalVotes: 4500000
  },
  {
    year: 2019,
    PP: 27.7,
    PSOE: 27.8,
    Podemos: 9.0,
    IU: 0,
    Ciudadanos: 19.5,
    Vox: 8.0,
    MasMadrid: 16.5,
    turnout: 71.1,
    totalVotes: 4300000
  },
  {
    year: 2023,
    PP: 47.32,
    PSOE: 18.18,
    Podemos: 4.76,
    IU: 0,
    Ciudadanos: 1.57,
    Vox: 7.35,
    MasMadrid: 18.36,
    turnout: 65.5,
    totalVotes: 3410000
  }
]

const demographicTrends = [
  {
    year: 2015,
    age18_35: { PP: 15, PSOE: 25, Podemos: 35, Ciudadanos: 8, Vox: 0, MasMadrid: 0 },
    age36_50: { PP: 28, PSOE: 26, Podemos: 18, Ciudadanos: 6, Vox: 0, MasMadrid: 0 },
    age51_65: { PP: 38, PSOE: 28, Podemos: 8, Ciudadanos: 8, Vox: 0, MasMadrid: 0 },
    age65plus: { PP: 45, PSOE: 32, Podemos: 5, Ciudadanos: 5, Vox: 0, MasMadrid: 0 }
  },
  {
    year: 2019,
    age18_35: { PP: 18, PSOE: 22, Podemos: 15, Ciudadanos: 15, Vox: 5, MasMadrid: 28 },
    age36_50: { PP: 25, PSOE: 24, Podemos: 12, Ciudadanos: 22, Vox: 8, MasMadrid: 18 },
    age51_65: { PP: 32, PSOE: 28, Podemos: 8, Ciudadanos: 20, Vox: 10, MasMadrid: 12 },
    age65plus: { PP: 42, PSOE: 35, Podemos: 5, Ciudadanos: 15, Vox: 8, MasMadrid: 8 }
  },
  {
    year: 2023,
    age18_35: { PP: 22, PSOE: 20, Podemos: 8, Ciudadanos: 2, Vox: 8, MasMadrid: 25 },
    age36_50: { PP: 38, PSOE: 20, Podemos: 6, Ciudadanos: 2, Vox: 9, MasMadrid: 18 },
    age51_65: { PP: 52, PSOE: 22, Podemos: 4, Ciudadanos: 1, Vox: 8, MasMadrid: 12 },
    age65plus: { PP: 58, PSOE: 28, Podemos: 3, Ciudadanos: 1, Vox: 7, MasMadrid: 8 }
  }
]

type DemographicYearRow = (typeof demographicTrends)[number]
type AgeGroupKey = Exclude<keyof DemographicYearRow, 'year'>

const issueEvolution = [
  {
    year: 2015,
    economy: 85,
    corruption: 75,
    unemployment: 80,
    healthcare: 60,
    education: 55,
    environment: 22,
    housing: 35,
    immigration: 25
  },
  {
    year: 2019,
    economy: 70,
    corruption: 65,
    unemployment: 60,
    healthcare: 65,
    education: 60,
    environment: 31,
    housing: 45,
    immigration: 35
  },
  {
    year: 2023,
    economy: 75,
    corruption: 55,
    unemployment: 45,
    healthcare: 70,
    education: 65,
    environment: 38,
    housing: 68,
    immigration: 42
  }
]

const keyTrendInsights = [
  {
    title: "PP Resurrection (2019-2023)",
    change: "+19.6pp",
    trend: "up",
    description: "Dramatic recovery from historic low to absolute majority",
    factors: ["Ayuso leadership effect", "COVID management", "Economic liberalism", "Anti-independence stance"]
  },
  {
    title: "Centrist Collapse",
    change: "-17.9pp",
    trend: "down",
    description: "Ciudadanos virtual disappearance from political map",
    factors: ["Leadership crisis", "Ideological confusion", "Voter migration to PP/PSOE"]
  },
  {
    title: "Left Fragmentation",
    change: "-8.0pp",
    trend: "down",
    description: "Podemos collapse and PSOE decline despite stable Más Madrid",
    factors: ["Internal conflicts", "Ideological splits", "Failed consolidation"]
  },
  {
    title: "Turnout Decline",
    change: "-5.6pp",
    trend: "down",
    description: "Significant drop in voter participation, especially among youth",
    factors: ["Political disillusionment", "COVID impact", "Reduced mobilization"]
  }
]

export default function TrendAnalysis() {
  const [selectedMetric, setSelectedMetric] = useState('parties')
  const [selectedAge, setSelectedAge] = useState<AgeGroupKey>('age36_50')
  const [activeTab, setActiveTab] = useState('electoral')

  const partyTrendData = electoralTrends.map(year => ({
    year: year.year,
    PP: year.PP,
    PSOE: year.PSOE,
    'Más Madrid': year.MasMadrid,
    Podemos: year.Podemos,
    Ciudadanos: year.Ciudadanos,
    Vox: year.Vox
  }))

  const turnoutTrendData = electoralTrends.map(year => ({
    year: year.year,
    turnout: year.turnout,
    totalVotes: year.totalVotes / 1000000
  }))

  const ageGroupData = demographicTrends.map((row) => ({
    year: row.year,
    ...row[selectedAge],
  }))

  const issueData = issueEvolution.map(year => ({
    year: year.year,
    Economy: year.economy,
    Housing: year.housing,
    Environment: year.environment,
    Healthcare: year.healthcare,
    Immigration: year.immigration
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Electoral Trend Analysis</h2>
          <p className="text-gray-600 mt-2">Political evolution in Madrid Community (2015-2023)</p>
        </div>
        <Badge variant="outline" className="bg-blue-50">
          <Calendar className="w-3 h-3 mr-1" />
          3 Election Cycles
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="electoral">Electoral Trends</TabsTrigger>
          <TabsTrigger value="demographic">Demographic Shifts</TabsTrigger>
          <TabsTrigger value="issues">Issue Evolution</TabsTrigger>
          <TabsTrigger value="insights">Key Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="electoral" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Party Vote Share Evolution</CardTitle>
                <CardDescription>Electoral performance across three cycles</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={partyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="PP" stroke="#3B82F6" strokeWidth={3} />
                    <Line type="monotone" dataKey="PSOE" stroke="#EF4444" strokeWidth={3} />
                    <Line type="monotone" dataKey="Más Madrid" stroke="#10B981" strokeWidth={3} />
                    <Line type="monotone" dataKey="Ciudadanos" stroke="#F59E0B" strokeWidth={3} />
                    <Line type="monotone" dataKey="Vox" stroke="#8B5CF6" strokeWidth={3} />
                    <Line type="monotone" dataKey="Podemos" stroke="#EC4899" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Turnout & Participation Trends</CardTitle>
                <CardDescription>Voter engagement over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={turnoutTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="turnout" fill="#3B82F6" name="Turnout %" />
                    <Line yAxisId="right" type="monotone" dataKey="totalVotes" stroke="#EF4444" strokeWidth={3} name="Total Votes (M)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Changes Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyTrendInsights.map((insight, index) => (
              <Card key={index} className={`${insight.trend === 'up' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {insight.trend === 'up' ? 
                      <TrendingUp className="w-5 h-5 text-green-600" /> : 
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    }
                    {insight.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${insight.trend === 'up' ? 'text-green-700' : 'text-red-700'} mb-2`}>
                    {insight.change}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
                  <div className="space-y-1">
                    {insight.factors.slice(0, 2).map((factor, i) => (
                      <Badge key={i} variant="secondary" className="text-xs mr-1">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Electoral Volatility */}
          <Card>
            <CardHeader>
              <CardTitle>Electoral Volatility Analysis</CardTitle>
              <CardDescription>Party system stability and change patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-700">Winners (2015-2023)</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span className="text-sm">PP</span>
                      <span className="text-sm font-bold text-green-700">+14.2pp</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span className="text-sm">Más Madrid</span>
                      <span className="text-sm font-bold text-green-700">+18.4pp</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span className="text-sm">Vox</span>
                      <span className="text-sm font-bold text-green-700">+7.4pp</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-red-700">Losers (2015-2023)</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                      <span className="text-sm">PSOE</span>
                      <span className="text-sm font-bold text-red-700">-7.0pp</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                      <span className="text-sm">Podemos</span>
                      <span className="text-sm font-bold text-red-700">-8.0pp</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                      <span className="text-sm">Ciudadanos</span>
                      <span className="text-sm font-bold text-red-700">-4.4pp</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">System Changes</h4>
                  <div className="space-y-2">
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium">Effective Parties</p>
                      <p className="text-xs text-gray-600">2015: 5.2 → 2023: 4.1</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium">Volatility Index</p>
                      <p className="text-xs text-gray-600">2015-19: 28.4 → 2019-23: 31.2</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-medium">Fragmentation</p>
                      <p className="text-xs text-gray-600">High → Moderate</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographic" className="space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <Select
              value={selectedAge}
              onValueChange={(value) => setSelectedAge(value as AgeGroupKey)}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="age18_35">18-35 Years</SelectItem>
                <SelectItem value="age36_50">36-50 Years</SelectItem>
                <SelectItem value="age51_65">51-65 Years</SelectItem>
                <SelectItem value="age65plus">65+ Years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Voting Patterns by Age Group</CardTitle>
              <CardDescription>
                {selectedAge === 'age18_35' && 'Young voters (18-35 years)'}
                {selectedAge === 'age36_50' && 'Middle-aged voters (36-50 years)'}
                {selectedAge === 'age51_65' && 'Older middle-aged voters (51-65 years)'}
                {selectedAge === 'age65plus' && 'Senior voters (65+ years)'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={ageGroupData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="PP" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
                  <Area type="monotone" dataKey="PSOE" stackId="1" stroke="#EF4444" fill="#EF4444" />
                  <Area type="monotone" dataKey="MasMadrid" stackId="1" stroke="#10B981" fill="#10B981" />
                  <Area type="monotone" dataKey="Ciudadanos" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
                  <Area type="monotone" dataKey="Vox" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" />
                  <Area type="monotone" dataKey="Podemos" stackId="1" stroke="#EC4899" fill="#EC4899" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">18-35 Years</CardTitle>
                <CardDescription>Young voters trend</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">PP Growth</span>
                    <span className="text-sm font-bold text-blue-600">+7pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">PSOE Decline</span>
                    <span className="text-sm font-bold text-red-600">-5pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Más Madrid</span>
                    <span className="text-sm font-bold text-green-600">Stable</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">36-50 Years</CardTitle>
                <CardDescription>Middle-aged trend</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">PP Growth</span>
                    <span className="text-sm font-bold text-blue-600">+10pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">PSOE Decline</span>
                    <span className="text-sm font-bold text-red-600">-6pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Ciudadanos</span>
                    <span className="text-sm font-bold text-red-600">-20pp</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">51-65 Years</CardTitle>
                <CardDescription>Older middle-aged</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">PP Growth</span>
                    <span className="text-sm font-bold text-blue-600">+14pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">PSOE Decline</span>
                    <span className="text-sm font-bold text-red-600">-6pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Ciudadanos</span>
                    <span className="text-sm font-bold text-red-600">-19pp</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">65+ Years</CardTitle>
                <CardDescription>Senior voters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">PP Growth</span>
                    <span className="text-sm font-bold text-blue-600">+13pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">PSOE Decline</span>
                    <span className="text-sm font-bold text-red-600">-4pp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">High Loyalty</span>
                    <span className="text-sm font-bold text-gray-600">80%+</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="issues" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Issue Priority Evolution</CardTitle>
              <CardDescription>How voter concerns have changed over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={issueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="Economy" stroke="#3B82F6" strokeWidth={3} />
                  <Line type="monotone" dataKey="Housing" stroke="#EF4444" strokeWidth={3} />
                  <Line type="monotone" dataKey="Environment" stroke="#10B981" strokeWidth={3} />
                  <Line type="monotone" dataKey="Healthcare" stroke="#F59E0B" strokeWidth={3} />
                  <Line type="monotone" dataKey="Immigration" stroke="#8B5CF6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Rising Issues</CardTitle>
                <CardDescription>Growing voter concerns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Housing Crisis</span>
                  <Badge className="bg-green-600">+33pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Environment</span>
                  <Badge className="bg-green-600">+16pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Immigration</span>
                  <Badge className="bg-green-600">+17pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Healthcare</span>
                  <Badge className="bg-green-600">+10pp</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800">Declining Issues</CardTitle>
                <CardDescription>Reduced priority concerns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Unemployment</span>
                  <Badge variant="destructive">-35pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Corruption</span>
                  <Badge variant="destructive">-20pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Economic Crisis</span>
                  <Badge variant="destructive">-10pp</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-800">Stable Issues</CardTitle>
                <CardDescription>Consistent concerns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Education</span>
                  <Badge variant="outline">+10pp</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Public Services</span>
                  <Badge variant="outline">Stable</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Security</span>
                  <Badge variant="outline">+5pp</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {keyTrendInsights.map((insight, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {insight.trend === 'up' ? 
                      <TrendingUp className="w-5 h-5 text-green-600" /> : 
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    }
                    {insight.title}
                  </CardTitle>
                  <CardDescription>{insight.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${insight.trend === 'up' ? 'text-green-700' : 'text-red-700'} mb-4`}>
                    {insight.change}
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Key Factors:</p>
                    <div className="space-y-1">
                      {insight.factors.map((factor, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span className="text-sm text-gray-600">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Strategic Implications for Oscar Lopez</CardTitle>
              <CardDescription>Key takeaways from trend analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-green-700">Opportunities</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Center Space Vacuum</p>
                      <p className="text-xs text-gray-600">Ciudadanos collapse leaves 20% of voters without clear representation</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Housing Crisis Salience</p>
                      <p className="text-xs text-gray-600">Cross-cutting issue affecting all age groups under 50</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="font-medium text-sm">Youth Disengagement</p>
                      <p className="text-xs text-gray-600">Low turnout creates mobilization opportunity</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-red-700">Challenges</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="font-medium text-sm">PP Hegemony</p>
                      <p className="text-xs text-gray-600">Strong performance across all age groups and districts</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="font-medium text-sm">Left Fragmentation</p>
                      <p className="text-xs text-gray-600">Competition with Más Madrid for progressive votes</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="font-medium text-sm">Turnout Decline</p>
                      <p className="text-xs text-gray-600">Overall political disengagement affects mobilization</p>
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
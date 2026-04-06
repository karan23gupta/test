'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, TrendingUp, MapPin, Target, Euro, GraduationCap, Home, Briefcase } from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const voterClusters = [
  {
    id: 'affluent_conservatives',
    name: 'Affluent Conservatives',
    size: 25,
    color: '#3B82F6',
    description: 'High-income professionals in premium districts',
    demographics: {
      income: '€30,000+',
      age: '45-65',
      education: 'University',
      turnout: 73
    },
    geography: ['Salamanca', 'Chamberí', 'Pozuelo', 'Majadahonda'],
    politicalBehavior: {
      loyalty: 76,
      swingPotential: 'Very Low',
      primaryConcerns: ['Tax Policy', 'Security', 'Property Values', 'Business Environment']
    },
    persona: {
      name: 'Elena',
      age: 52,
      occupation: 'Senior Marketing Director',
      location: 'Salamanca',
      income: '€45,000',
      lifestyle: 'Premium shopping, private healthcare, BMW owner'
    }
  },
  {
    id: 'urban_progressives',
    name: 'Urban Progressives',
    size: 18,
    color: '#10B981',
    description: 'Creative professionals in central districts',
    demographics: {
      income: '€20,000-35,000',
      age: '25-45',
      education: 'University',
      turnout: 64
    },
    geography: ['Centro', 'Malasaña', 'Chueca', 'Retiro'],
    politicalBehavior: {
      loyalty: 60,
      swingPotential: 'Medium',
      primaryConcerns: ['Climate Change', 'LGBTI+ Rights', 'Housing', 'Culture']
    },
    persona: {
      name: 'Carlos',
      age: 34,
      occupation: 'Graphic Designer',
      location: 'Malasaña',
      income: '€28,000',
      lifestyle: 'Craft beer, cycling, vegetarian, art galleries'
    }
  },
  {
    id: 'working_class',
    name: 'Working Class Socialists',
    size: 22,
    color: '#EF4444',
    description: 'Traditional PSOE base in southern districts',
    demographics: {
      income: '€15,000-25,000',
      age: '35-55',
      education: 'Secondary',
      turnout: 63
    },
    geography: ['Vallecas', 'Carabanchel', 'Usera', 'Villaverde'],
    politicalBehavior: {
      loyalty: 70,
      swingPotential: 'Low',
      primaryConcerns: ['Employment', 'Healthcare', 'Education', 'Social Services']
    },
    persona: {
      name: 'María',
      age: 43,
      occupation: 'Hospital Cleaner',
      location: 'Vallecas',
      income: '€18,000',
      lifestyle: 'Public transport, local markets, community centers'
    }
  },
  {
    id: 'suburban_families',
    name: 'Suburban Families',
    size: 20,
    color: '#F59E0B',
    description: 'Key swing voters in outer districts',
    demographics: {
      income: '€25,000-35,000',
      age: '30-50',
      education: 'Mixed',
      turnout: 67
    },
    geography: ['Fuencarral-El Pardo', 'Hortaleza', 'Outer Districts'],
    politicalBehavior: {
      loyalty: 35,
      swingPotential: 'High',
      primaryConcerns: ['Education', 'Transport', 'Family Services', 'Local Issues']
    },
    persona: {
      name: 'David',
      age: 38,
      occupation: 'IT Technician',
      location: 'Fuencarral-El Pardo',
      income: '€32,000',
      lifestyle: 'Family activities, shopping centers, car owner'
    }
  },
  {
    id: 'young_precariat',
    name: 'Young Urban Precariat',
    size: 15,
    color: '#8B5CF6',
    description: 'Underemployed graduates with low turnout',
    demographics: {
      income: '€12,000-22,000',
      age: '18-35',
      education: 'University',
      turnout: 50
    },
    geography: ['Scattered Central/Accessible Districts'],
    politicalBehavior: {
      loyalty: 25,
      swingPotential: 'Medium',
      primaryConcerns: ['Housing', 'Employment', 'Climate', 'Precarity']
    },
    persona: {
      name: 'Sofía',
      age: 27,
      occupation: 'Freelance Journalist',
      location: 'Shared Flat',
      income: '€15,000',
      lifestyle: 'Shared economy, social activism, digital native'
    }
  }
]

const COLORS = ['#3B82F6', '#10B981', '#EF4444', '#F59E0B', '#8B5CF6']

export default function VoterClusters() {
  const [selectedCluster, setSelectedCluster] = useState(voterClusters[0])
  const [activeView, setActiveView] = useState('overview')

  const pieData = voterClusters.map(cluster => ({
    name: cluster.name,
    value: cluster.size,
    color: cluster.color
  }))

  const turnoutData = voterClusters.map(cluster => ({
    name: cluster.name.split(' ')[0],
    turnout: cluster.demographics.turnout,
    size: cluster.size
  }))

  const loyaltyData = voterClusters.map(cluster => ({
    name: cluster.name.split(' ')[0],
    loyalty: cluster.politicalBehavior.loyalty,
    swing: cluster.politicalBehavior.swingPotential === 'High' ? 80 : 
           cluster.politicalBehavior.swingPotential === 'Medium' ? 50 : 20
  }))

  const radarData = [
    { subject: 'Size', A: selectedCluster.size, fullMark: 30 },
    { subject: 'Turnout', A: selectedCluster.demographics.turnout, fullMark: 100 },
    { subject: 'Loyalty', A: selectedCluster.politicalBehavior.loyalty, fullMark: 100 },
    { subject: 'Swing Potential', A: selectedCluster.politicalBehavior.swingPotential === 'High' ? 80 : 
                                     selectedCluster.politicalBehavior.swingPotential === 'Medium' ? 50 : 20, fullMark: 100 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Voter Cluster Analysis</h2>
          <p className="text-gray-600 mt-2">Detailed segmentation of Madrid's electorate</p>
        </div>
        <Badge variant="outline" className="bg-blue-50">
          <Users className="w-3 h-3 mr-1" />
          5 Primary Segments
        </Badge>
      </div>

      <Tabs value={activeView} onValueChange={setActiveView}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="personas">Personas</TabsTrigger>
          <TabsTrigger value="targeting">Targeting</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cluster Size Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Cluster Size Distribution</CardTitle>
                <CardDescription>Percentage of total electorate</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name.split(' ')[0]}: ${value}%`}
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

            {/* Turnout vs Size */}
            <Card>
              <CardHeader>
                <CardTitle>Turnout by Cluster</CardTitle>
                <CardDescription>Voting participation rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={turnoutData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="turnout" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Cluster Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {voterClusters.map((cluster) => (
              <Card 
                key={cluster.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedCluster.id === cluster.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedCluster(cluster)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{cluster.name}</CardTitle>
                    <Badge style={{ backgroundColor: cluster.color, color: 'white' }}>
                      {cluster.size}%
                    </Badge>
                  </div>
                  <CardDescription>{cluster.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Euro className="w-4 h-4 text-gray-500" />
                      <span>{cluster.demographics.income}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span>{cluster.demographics.age}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-gray-500" />
                      <span>{cluster.demographics.education}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-gray-500" />
                      <span>{cluster.demographics.turnout}%</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Party Loyalty</span>
                      <span>{cluster.politicalBehavior.loyalty}%</span>
                    </div>
                    <Progress value={cluster.politicalBehavior.loyalty} className="h-2" />
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Primary Concerns:</p>
                    <div className="flex flex-wrap gap-1">
                      {cluster.politicalBehavior.primaryConcerns.slice(0, 2).map((concern, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {concern}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Loyalty vs Swing Potential</CardTitle>
                <CardDescription>Party loyalty and persuasion difficulty</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={loyaltyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="loyalty" fill="#3B82F6" name="Loyalty %" />
                    <Bar dataKey="swing" fill="#F59E0B" name="Swing Potential %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Selected Cluster Profile</CardTitle>
                <CardDescription>{selectedCluster.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name={selectedCluster.name}
                      dataKey="A"
                      stroke={selectedCluster.color}
                      fill={selectedCluster.color}
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Geographic Distribution</CardTitle>
              <CardDescription>Primary districts for {selectedCluster.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {selectedCluster.geography.map((district, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium">{district}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="personas" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {voterClusters.map((cluster) => (
              <Card key={cluster.id}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: cluster.color }}
                    >
                      {cluster.persona.name[0]}
                    </div>
                    <div>
                      <CardTitle>{cluster.persona.name} - {cluster.name}</CardTitle>
                      <CardDescription>{cluster.persona.age} years old, {cluster.persona.occupation}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-gray-500" />
                      <span>{cluster.persona.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Euro className="w-4 h-4 text-gray-500" />
                      <span>{cluster.persona.income}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-gray-500" />
                      <span>{cluster.persona.occupation}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-gray-500" />
                      <span>{cluster.politicalBehavior.swingPotential} Swing</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Lifestyle:</p>
                    <p className="text-sm text-gray-600">{cluster.persona.lifestyle}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Key Concerns:</p>
                    <div className="flex flex-wrap gap-1">
                      {cluster.politicalBehavior.primaryConcerns.map((concern, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {concern}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="targeting" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">High Priority Targets</CardTitle>
                <CardDescription>Primary campaign focus</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {voterClusters
                  .filter(c => c.politicalBehavior.swingPotential === 'High')
                  .map(cluster => (
                    <div key={cluster.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{cluster.name}</p>
                        <p className="text-sm text-gray-600">{cluster.size}% of electorate</p>
                      </div>
                      <Badge className="bg-green-600">High</Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="text-yellow-800">Medium Priority</CardTitle>
                <CardDescription>Secondary targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {voterClusters
                  .filter(c => c.politicalBehavior.swingPotential === 'Medium')
                  .map(cluster => (
                    <div key={cluster.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{cluster.name}</p>
                        <p className="text-sm text-gray-600">{cluster.size}% of electorate</p>
                      </div>
                      <Badge variant="secondary">Medium</Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800">Defensive/Monitor</CardTitle>
                <CardDescription>Maintain or monitor</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {voterClusters
                  .filter(c => c.politicalBehavior.swingPotential === 'Low' || c.politicalBehavior.swingPotential === 'Very Low')
                  .map(cluster => (
                    <div key={cluster.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{cluster.name}</p>
                        <p className="text-sm text-gray-600">{cluster.size}% of electorate</p>
                      </div>
                      <Badge variant="destructive">
                        {cluster.politicalBehavior.swingPotential}
                      </Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
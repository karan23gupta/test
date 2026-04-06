'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MapPin, TrendingUp, Users, Target, BarChart3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts'

const madridDistricts = [
  {
    id: 'centro',
    name: 'Centro',
    population: 138204,
    incomeZone: 2,
    dominantSegment: 'Urban Progressives',
    results2023: { PP: 35.2, PSOE: 16.8, MM: 28.5, Vox: 6.1 },
    turnout: 62.3,
    swingPotential: 'Medium',
    keyIssues: ['Housing', 'Gentrification'],
    color: '#10B981'
  },
  {
    id: 'arganzuela',
    name: 'Arganzuela',
    population: 153304,
    incomeZone: 2,
    dominantSegment: 'Mixed Progressive',
    results2023: { PP: 42.1, PSOE: 18.9, MM: 22.4, Vox: 7.2 },
    turnout: 65.8,
    swingPotential: 'Medium',
    keyIssues: ['Transport', 'Development'],
    color: '#10B981'
  },
  {
    id: 'retiro',
    name: 'Retiro',
    population: 117918,
    incomeZone: 3,
    dominantSegment: 'Affluent Conservative',
    results2023: { PP: 52.8, PSOE: 14.2, MM: 18.9, Vox: 5.8 },
    turnout: 71.2,
    swingPotential: 'Low',
    keyIssues: ['Security', 'Services'],
    color: '#3B82F6'
  },
  {
    id: 'salamanca',
    name: 'Salamanca',
    population: 145702,
    incomeZone: 3,
    dominantSegment: 'Affluent Conservative',
    results2023: { PP: 58.9, PSOE: 12.1, MM: 16.4, Vox: 4.9 },
    turnout: 73.1,
    swingPotential: 'Very Low',
    keyIssues: ['Tax Policy'],
    color: '#3B82F6'
  },
  {
    id: 'chamartin',
    name: 'Chamartín',
    population: 144796,
    incomeZone: 3,
    dominantSegment: 'Affluent Conservative',
    results2023: { PP: 54.3, PSOE: 13.8, MM: 17.2, Vox: 6.1 },
    turnout: 72.4,
    swingPotential: 'Low',
    keyIssues: ['Business Environment'],
    color: '#3B82F6'
  },
  {
    id: 'tetuan',
    name: 'Tetuán',
    population: 160002,
    incomeZone: 2,
    dominantSegment: 'Mixed Working',
    results2023: { PP: 45.8, PSOE: 19.4, MM: 18.2, Vox: 8.9 },
    turnout: 64.7,
    swingPotential: 'Medium',
    keyIssues: ['Immigration', 'Integration'],
    color: '#F59E0B'
  },
  {
    id: 'chamberi',
    name: 'Chamberí',
    population: 138204,
    incomeZone: 3,
    dominantSegment: 'Affluent Conservative',
    results2023: { PP: 51.2, PSOE: 15.6, MM: 19.8, Vox: 5.4 },
    turnout: 70.9,
    swingPotential: 'Low',
    keyIssues: ['Urban Planning'],
    color: '#3B82F6'
  },
  {
    id: 'fuencarral',
    name: 'Fuencarral-El Pardo',
    population: 248443,
    incomeZone: 2,
    dominantSegment: 'Suburban Families',
    results2023: { PP: 48.9, PSOE: 20.1, MM: 16.8, Vox: 7.8 },
    turnout: 67.3,
    swingPotential: 'High',
    keyIssues: ['Education', 'Transport'],
    color: '#F59E0B'
  },
  {
    id: 'moncloa',
    name: 'Moncloa-Aravaca',
    population: 121757,
    incomeZone: 2,
    dominantSegment: 'Mixed Progressive',
    results2023: { PP: 46.2, PSOE: 17.9, MM: 21.4, Vox: 6.8 },
    turnout: 68.1,
    swingPotential: 'Medium',
    keyIssues: ['University', 'Housing'],
    color: '#10B981'
  },
  {
    id: 'latina',
    name: 'Latina',
    population: 241672,
    incomeZone: 1,
    dominantSegment: 'Working Class',
    results2023: { PP: 44.1, PSOE: 22.8, MM: 17.9, Vox: 9.2 },
    turnout: 63.4,
    swingPotential: 'Medium',
    keyIssues: ['Employment', 'Services'],
    color: '#EF4444'
  },
  {
    id: 'carabanchel',
    name: 'Carabanchel',
    population: 262339,
    incomeZone: 1,
    dominantSegment: 'Working Class',
    results2023: { PP: 41.8, PSOE: 24.6, MM: 18.1, Vox: 10.1 },
    turnout: 62.8,
    swingPotential: 'Medium',
    keyIssues: ['Social Services'],
    color: '#EF4444'
  },
  {
    id: 'usera',
    name: 'Usera',
    population: 142746,
    incomeZone: 1,
    dominantSegment: 'Working Class',
    results2023: { PP: 39.2, PSOE: 26.4, MM: 19.2, Vox: 9.8 },
    turnout: 61.9,
    swingPotential: 'Low',
    keyIssues: ['Healthcare', 'Employment'],
    color: '#EF4444'
  },
  {
    id: 'vallecas',
    name: 'Puente de Vallecas',
    population: 241603,
    incomeZone: 1,
    dominantSegment: 'Working Class',
    results2023: { PP: 37.8, PSOE: 28.1, MM: 20.4, Vox: 8.9 },
    turnout: 60.5,
    swingPotential: 'Low',
    keyIssues: ['Workers Rights'],
    color: '#EF4444'
  },
  {
    id: 'hortaleza',
    name: 'Hortaleza',
    population: 198391,
    incomeZone: 2,
    dominantSegment: 'Suburban Families',
    results2023: { PP: 49.2, PSOE: 19.8, MM: 16.4, Vox: 8.2 },
    turnout: 66.9,
    swingPotential: 'High',
    keyIssues: ['Family Services'],
    color: '#F59E0B'
  },
  {
    id: 'villaverde',
    name: 'Villaverde',
    population: 159038,
    incomeZone: 1,
    dominantSegment: 'Working Class',
    results2023: { PP: 40.1, PSOE: 25.8, MM: 18.9, Vox: 10.4 },
    turnout: 62.1,
    swingPotential: 'Low',
    keyIssues: ['Industrial Jobs'],
    color: '#EF4444'
  }
]

const getSwingColor = (potential: string) => {
  switch (potential) {
    case 'High': return '#10B981'
    case 'Medium': return '#F59E0B'
    case 'Low': return '#EF4444'
    case 'Very Low': return '#7F1D1D'
    default: return '#6B7280'
  }
}

const getIncomeZoneColor = (zone: number) => {
  switch (zone) {
    case 1: return '#FEE2E2' // Low income - light red
    case 2: return '#FEF3C7' // Medium income - light yellow
    case 3: return '#DBEAFE' // High income - light blue
    default: return '#F3F4F6'
  }
}

export default function GeographicMap() {
  const [selectedDistrict, setSelectedDistrict] = useState(madridDistricts[0])
  const [mapView, setMapView] = useState('swing')
  const [activeTab, setActiveTab] = useState('overview')

  const scatterData = madridDistricts.map(district => ({
    x: district.turnout,
    y: district.results2023.PP,
    name: district.name,
    size: district.population / 10000,
    swing: district.swingPotential
  }))

  const turnoutData = madridDistricts
    .sort((a, b) => b.turnout - a.turnout)
    .slice(0, 10)
    .map(district => ({
      name: district.name.split('-')[0],
      turnout: district.turnout,
      swing: district.swingPotential
    }))

  const swingDistrictsData = madridDistricts
    .filter(d => d.swingPotential === 'High' || d.swingPotential === 'Medium')
    .map(district => ({
      name: district.name.split('-')[0],
      population: district.population,
      swing: district.swingPotential === 'High' ? 80 : 50,
      pp: district.results2023.PP,
      psoe: district.results2023.PSOE
    }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Geographic Analysis</h2>
          <p className="text-gray-600 mt-2">District-level voter distribution and targeting opportunities</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={mapView} onValueChange={setMapView}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="swing">Swing Potential</SelectItem>
              <SelectItem value="income">Income Zones</SelectItem>
              <SelectItem value="turnout">Turnout Rates</SelectItem>
              <SelectItem value="results">2023 Results</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">District Overview</TabsTrigger>
          <TabsTrigger value="targeting">Targeting Analysis</TabsTrigger>
          <TabsTrigger value="trends">Performance Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Map Visualization */}
          <Card>
            <CardHeader>
              <CardTitle>Madrid Districts Map</CardTitle>
              <CardDescription>
                {mapView === 'swing' && 'Districts colored by swing voter potential'}
                {mapView === 'income' && 'Districts colored by income zones'}
                {mapView === 'turnout' && 'Districts colored by voter turnout'}
                {mapView === 'results' && 'Districts colored by 2023 election results'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {madridDistricts.map((district) => {
                  let bgColor = '#F3F4F6'
                  let textColor = '#374151'
                  
                  if (mapView === 'swing') {
                    bgColor = getSwingColor(district.swingPotential)
                    textColor = 'white'
                  } else if (mapView === 'income') {
                    bgColor = getIncomeZoneColor(district.incomeZone)
                    textColor = '#374151'
                  } else if (mapView === 'turnout') {
                    const intensity = district.turnout / 80
                    bgColor = `rgba(59, 130, 246, ${intensity})`
                    textColor = intensity > 0.5 ? 'white' : '#374151'
                  } else if (mapView === 'results') {
                    if (district.results2023.PP > 45) {
                      bgColor = '#3B82F6'
                      textColor = 'white'
                    } else if (district.results2023.PSOE > district.results2023.PP) {
                      bgColor = '#EF4444'
                      textColor = 'white'
                    } else {
                      bgColor = '#F59E0B'
                      textColor = 'white'
                    }
                  }

                  return (
                    <div
                      key={district.id}
                      className={`p-3 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                        selectedDistrict.id === district.id ? 'ring-2 ring-gray-900' : ''
                      }`}
                      style={{ backgroundColor: bgColor, color: textColor }}
                      onClick={() => setSelectedDistrict(district)}
                    >
                      <div className="text-sm font-medium">{district.name}</div>
                      <div className="text-xs opacity-90">
                        {mapView === 'swing' && district.swingPotential}
                        {mapView === 'income' && `Zone ${district.incomeZone}`}
                        {mapView === 'turnout' && `${district.turnout}%`}
                        {mapView === 'results' && `PP: ${district.results2023.PP}%`}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                {mapView === 'swing' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <span>High Swing Potential</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                      <span>Medium Swing Potential</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-500 rounded"></div>
                      <span>Low Swing Potential</span>
                    </div>
                  </>
                )}
                {mapView === 'income' && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-blue-200 rounded"></div>
                      <span>High Income (Zone 3)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-yellow-200 rounded"></div>
                      <span>Medium Income (Zone 2)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-200 rounded"></div>
                      <span>Low Income (Zone 1)</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Selected District Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{selectedDistrict.name} - District Profile</CardTitle>
                <CardDescription>Detailed analysis of selected district</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Population</p>
                      <p className="font-semibold">{selectedDistrict.population.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Turnout 2023</p>
                      <p className="font-semibold">{selectedDistrict.turnout}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Swing Potential</p>
                      <Badge 
                        className={`${
                          selectedDistrict.swingPotential === 'High' ? 'bg-green-500' :
                          selectedDistrict.swingPotential === 'Medium' ? 'bg-yellow-500' :
                          'bg-red-500'
                        } text-white`}
                      >
                        {selectedDistrict.swingPotential}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Income Zone</p>
                      <p className="font-semibold">Zone {selectedDistrict.incomeZone}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Dominant Segment:</p>
                  <Badge variant="outline">{selectedDistrict.dominantSegment}</Badge>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Key Issues:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedDistrict.keyIssues.map((issue, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {issue}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2023 Election Results</CardTitle>
                <CardDescription>{selectedDistrict.name} voting breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">PP</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${selectedDistrict.results2023.PP}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-12">{selectedDistrict.results2023.PP}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">PSOE</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${selectedDistrict.results2023.PSOE}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-12">{selectedDistrict.results2023.PSOE}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Más Madrid</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${selectedDistrict.results2023.MM}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-12">{selectedDistrict.results2023.MM}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Vox</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-orange-600 h-2 rounded-full" 
                          style={{ width: `${selectedDistrict.results2023.Vox}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-12">{selectedDistrict.results2023.Vox}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="targeting" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>High-Priority Target Districts</CardTitle>
                <CardDescription>Districts with highest swing potential</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={swingDistrictsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="swing" fill="#10B981" name="Swing Potential" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Turnout vs PP Performance</CardTitle>
                <CardDescription>Relationship between turnout and PP vote share</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={scatterData}>
                    <CartesianGrid />
                    <XAxis dataKey="x" name="Turnout" unit="%" />
                    <YAxis dataKey="y" name="PP Vote" unit="%" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter dataKey="y" fill="#3B82F6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>District Targeting Strategy</CardTitle>
              <CardDescription>Recommended approach by district type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-700">High Priority (Offensive)</h4>
                  {madridDistricts
                    .filter(d => d.swingPotential === 'High')
                    .map(district => (
                      <div key={district.id} className="p-3 bg-green-50 rounded-lg">
                        <p className="font-medium">{district.name}</p>
                        <p className="text-sm text-gray-600">{district.dominantSegment}</p>
                        <p className="text-xs text-green-700">Focus: {district.keyIssues.join(', ')}</p>
                      </div>
                    ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-yellow-700">Medium Priority (Competitive)</h4>
                  {madridDistricts
                    .filter(d => d.swingPotential === 'Medium')
                    .slice(0, 5)
                    .map(district => (
                      <div key={district.id} className="p-3 bg-yellow-50 rounded-lg">
                        <p className="font-medium">{district.name}</p>
                        <p className="text-sm text-gray-600">{district.dominantSegment}</p>
                        <p className="text-xs text-yellow-700">Focus: {district.keyIssues.join(', ')}</p>
                      </div>
                    ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-red-700">Defensive (Maintain)</h4>
                  {madridDistricts
                    .filter(d => d.swingPotential === 'Low' && d.results2023.PSOE > 20)
                    .slice(0, 5)
                    .map(district => (
                      <div key={district.id} className="p-3 bg-red-50 rounded-lg">
                        <p className="font-medium">{district.name}</p>
                        <p className="text-sm text-gray-600">{district.dominantSegment}</p>
                        <p className="text-xs text-red-700">Focus: {district.keyIssues.join(', ')}</p>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Turnout Analysis by District</CardTitle>
              <CardDescription>Highest turnout districts and their swing potential</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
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
        </TabsContent>
      </Tabs>
    </div>
  )
}
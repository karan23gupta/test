'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, TrendingUp, Map, Target, BarChart3, Settings } from 'lucide-react'
import VoterClusters from '@/components/VoterClusters'
import GeographicMap from '@/components/GeographicMap'
import TrendAnalysis from '@/components/TrendAnalysis'
import VoterSimulation from '@/components/VoterSimulation'
import CampaignStrategy from '@/components/CampaignStrategy'

export default function MadridVoterPortal() {
  const [activeTab, setActiveTab] = useState('overview')

  const voterStats = {
    totalVoters: 5211710,
    turnout2023: 65.5,
    swingVoters: 25,
    targetSegments: 5
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-red-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-red-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Madrid Voter Analysis Portal</h1>
                <p className="text-sm text-gray-600">Oscar Lopez Campaign - Community Elections 2027</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-blue-50">
                <Users className="w-3 h-3 mr-1" />
                {voterStats.totalVoters.toLocaleString()} Voters
              </Badge>
              <Badge variant="outline" className="bg-green-50">
                <TrendingUp className="w-3 h-3 mr-1" />
                {voterStats.turnout2023}% Turnout
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-fit lg:grid-cols-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="clusters" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Voter Clusters
            </TabsTrigger>
            <TabsTrigger value="geography" className="flex items-center gap-2">
              <Map className="w-4 h-4" />
              Geographic Map
            </TabsTrigger>
            <TabsTrigger value="trends" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Trend Analysis
            </TabsTrigger>
            <TabsTrigger value="simulation" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Simulation
            </TabsTrigger>
            <TabsTrigger value="strategy" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Campaign Strategy
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Total Electorate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-700">
                    {voterStats.totalVoters.toLocaleString()}
                  </div>
                  <p className="text-sm text-blue-600 mt-1">Registered voters (2023)</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Turnout Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-700">
                    {voterStats.turnout2023}%
                  </div>
                  <p className="text-sm text-green-600 mt-1">2023 Regional Election</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-600" />
                    Swing Voters
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-700">
                    {voterStats.swingVoters}%
                  </div>
                  <p className="text-sm text-orange-600 mt-1">Persuadable segments</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Target Segments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-700">
                    {voterStats.targetSegments}
                  </div>
                  <p className="text-sm text-purple-600 mt-1">Primary voter clusters</p>
                </CardContent>
              </Card>
            </div>

            {/* Key Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Strategic Opportunities</CardTitle>
                  <CardDescription>Key areas for campaign focus</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Suburban Families (20%)</h4>
                      <p className="text-sm text-gray-600">High swing potential, pragmatic voters focused on local issues</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Young Urban Precariat (15%)</h4>
                      <p className="text-sm text-gray-600">Low turnout but growth potential, housing and climate focused</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Center-Left Consolidation</h4>
                      <p className="text-sm text-gray-600">38.4% ideological space with fragmented representation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Electoral Trends</CardTitle>
                  <CardDescription>Key patterns from 2015-2023</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">PP Recovery</h4>
                      <p className="text-sm text-gray-600">From 27.7% (2019) to 47.3% (2023) - Ayuso effect</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Centrist Collapse</h4>
                      <p className="text-sm text-gray-600">Ciudadanos from 19.5% to 1.6% - vacant center space</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold">Left Fragmentation</h4>
                      <p className="text-sm text-gray-600">PSOE, Más Madrid, Podemos competing for same voters</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Other Tabs */}
          <TabsContent value="clusters">
            <VoterClusters />
          </TabsContent>

          <TabsContent value="geography">
            <GeographicMap />
          </TabsContent>

          <TabsContent value="trends">
            <TrendAnalysis />
          </TabsContent>

          <TabsContent value="simulation">
            <VoterSimulation />
          </TabsContent>

          <TabsContent value="strategy">
            <CampaignStrategy />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
'use client'

import { useState, useCallback } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Download,
  RotateCw,
  Zap,
  Database,
  Bot,
  Cpu,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Manager Agent ID
const MANAGER_AGENT_ID = '69446c4f78787390cded74f1'

// Sample problem statements for the dropdown
const EXAMPLE_PROMPTS = [
  {
    title: 'E-commerce Chatbot',
    description:
      'Build an AI chatbot for customer support that handles product recommendations, order tracking, and returns processing with knowledge of our product catalog and policies.',
  },
  {
    title: 'Resume Analysis System',
    description:
      'Create an intelligent resume screening tool that extracts skills, experience, and qualifications from resumes, ranks candidates based on job requirements, and generates interview insights.',
  },
  {
    title: 'Content Generation Engine',
    description:
      'Develop an automated content creation system that generates blog posts, social media content, and product descriptions based on brand guidelines and target audience preferences.',
  },
  {
    title: 'Data Analysis Assistant',
    description:
      'Build a tool that processes CSV files, generates data insights, creates visualizations, and provides business recommendations with natural language explanations.',
  },
]

// Types for the API response
interface ArchitectureSummary {
  agents: Array<{
    role: string
    count: number
    description: string
  }>
  knowledge_bases: Array<{
    type: string
    estimated_size_gb: number
  }>
  tools: Array<{
    name: string
    category: string
  }>
  memory_modules: string[]
  estimated_monthly_sessions: number
  estimated_queries_per_session: number
  architecture_notes: string
}

interface CostBreakdown {
  component: string
  unit_price: number
  quantity: number
  subtotal: number
}

interface CostEstimate {
  itemized_costs: CostBreakdown[]
  total_monthly_cost: number
  cost_breakdown_notes: string
  confidence_range: string
}

interface AgentResult {
  architecture_summary: ArchitectureSummary
  cost_estimate: CostEstimate
}

interface AgentResponse {
  status: 'success' | 'error'
  result: AgentResult
  metadata: {
    agent_name: string
    timestamp: string
  }
}

interface APIResponse {
  success: boolean
  response: AgentResponse
  error?: string
}

// Architecture Summary Component
function ArchitectureSummaryCard({
  data,
}: {
  data: ArchitectureSummary | null
}) {
  if (!data) return null

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg">Architecture Summary</CardTitle>
        <CardDescription>Detected system components and configuration</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {data.agents.length}
                </div>
                <div className="text-xs text-slate-600">Agents</div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {data.knowledge_bases.length}
                </div>
                <div className="text-xs text-slate-600">Knowledge Bases</div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {data.tools.length}
                </div>
                <div className="text-xs text-slate-600">Tools</div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {data.memory_modules.length}
                </div>
                <div className="text-xs text-slate-600">Memory Modules</div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {data.agents.length > 0 && (
          <Collapsible defaultOpen>
            <CollapsibleTrigger className="flex items-center gap-2 font-semibold text-slate-900">
              <ChevronDown className="h-4 w-4" />
              Agents
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 pt-3">
              {data.agents.map((agent, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-slate-900">
                        {agent.role}
                      </div>
                      <div className="text-sm text-slate-600">
                        {agent.description}
                      </div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700">
                      x{agent.count}
                    </Badge>
                  </div>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        )}

        {data.knowledge_bases.length > 0 && (
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-2 font-semibold text-slate-900">
              <ChevronDown className="h-4 w-4" />
              Knowledge Bases
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 pt-3">
              {data.knowledge_bases.map((kb, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3"
                >
                  <span className="font-medium text-slate-900">{kb.type}</span>
                  <Badge variant="outline">
                    {kb.estimated_size_gb} GB
                  </Badge>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        )}

        {data.tools.length > 0 && (
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-2 font-semibold text-slate-900">
              <ChevronDown className="h-4 w-4" />
              Tools
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 pt-3">
              {data.tools.map((tool, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3"
                >
                  <span className="font-medium text-slate-900">
                    {tool.name}
                  </span>
                  <Badge variant="outline">{tool.category}</Badge>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        )}

        {data.architecture_notes && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
            <p className="text-sm text-blue-900">{data.architecture_notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Cost Breakdown Component
function CostBreakdownCard({ data }: { data: CostEstimate | null }) {
  if (!data) return null

  const [expandedTokens, setExpandedTokens] = useState(false)

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg">Cost Breakdown</CardTitle>
        <CardDescription>Itemized monthly costs by component</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.itemized_costs.map((cost, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">{cost.component}</TableCell>
                  <TableCell className="text-right">
                    ${cost.unit_price.toFixed(4)}
                  </TableCell>
                  <TableCell className="text-right">{cost.quantity}</TableCell>
                  <TableCell className="text-right font-semibold text-blue-600">
                    ${cost.subtotal.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Separator />

        <div className="rounded-lg bg-blue-50 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-slate-700">Monthly Total Cost</span>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">
                ${data.total_monthly_cost.toFixed(2)}
              </div>
              <div className="text-xs text-slate-600">
                Confidence: {data.confidence_range}
              </div>
            </div>
          </div>
        </div>

        {data.cost_breakdown_notes && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-sm text-slate-700">{data.cost_breakdown_notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Main Page Component
export default function CreditCalculator() {
  // Input states
  const [problemStatement, setProblemStatement] = useState('')
  const [selectedModel, setSelectedModel] = useState('gpt-4.1')
  const [monthlySessions, setMonthlySessions] = useState([500])
  const [queriesPerSession, setQueriesPerSession] = useState([3])

  // Result states
  const [response, setResponse] = useState<AgentResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [previousCost, setPreviousCost] = useState<number | null>(null)

  // Validation
  const canCalculate = problemStatement.trim().length > 0
  const charCount = problemStatement.length
  const charLimit = 500

  // Handle calculate
  const handleCalculate = useCallback(async () => {
    if (!canCalculate) return

    setLoading(true)
    setError(null)
    if (response) {
      setPreviousCost(response.result.cost_estimate.total_monthly_cost)
    }

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_id: MANAGER_AGENT_ID,
          message: {
            problem_statement: problemStatement,
            model: selectedModel,
            monthly_sessions: monthlySessions[0],
            queries_per_session: queriesPerSession[0],
          },
        }),
      })

      const data: APIResponse = await res.json()

      if (data.success && data.response) {
        setResponse(data.response)
        setError(null)
      } else {
        setError(data.error || 'Failed to calculate estimate')
      }
    } catch (err) {
      setError('Network error. Please try again.')
      console.error('Calculate error:', err)
    } finally {
      setLoading(false)
    }
  }, [
    problemStatement,
    selectedModel,
    monthlySessions,
    queriesPerSession,
    canCalculate,
    response,
  ])

  // Handle reset
  const handleReset = useCallback(() => {
    setProblemStatement('')
    setSelectedModel('gpt-4.1')
    setMonthlySessions([500])
    setQueriesPerSession([3])
    setResponse(null)
    setError(null)
    setPreviousCost(null)
  }, [])

  // Load example
  const loadExample = useCallback((example: (typeof EXAMPLE_PROMPTS)[0]) => {
    setProblemStatement(example.description)
  }, [])

  // Export as PDF
  const handleExportPDF = useCallback(() => {
    if (!response) return

    const content = `
LYZR CREDIT CALCULATOR - ESTIMATE REPORT
Generated: ${new Date().toLocaleString()}

CONFIGURATION
Model: ${selectedModel}
Monthly Sessions: ${monthlySessions[0]}
Queries per Session: ${queriesPerSession[0]}

ARCHITECTURE SUMMARY
Agents: ${response.result.architecture_summary.agents.length}
Knowledge Bases: ${response.result.architecture_summary.knowledge_bases.length}
Tools: ${response.result.architecture_summary.tools.length}
Memory Modules: ${response.result.architecture_summary.memory_modules.length}

COST ESTIMATE
Total Monthly Cost: $${response.result.cost_estimate.total_monthly_cost.toFixed(2)}
Confidence Range: ${response.result.cost_estimate.confidence_range}

ITEMIZED COSTS
${response.result.cost_estimate.itemized_costs
  .map(
    (cost) =>
      `${cost.component}: $${cost.unit_price.toFixed(4)} x ${cost.quantity} = $${cost.subtotal.toFixed(2)}`
  )
  .join('\n')}

NOTES
${response.result.cost_estimate.cost_breakdown_notes}
${response.result.architecture_summary.architecture_notes}
    `.trim()

    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    )
    element.setAttribute(
      'download',
      `credit-estimate-${Date.now()}.txt`
    )
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }, [response, selectedModel, monthlySessions, queriesPerSession])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Lyzr Credit Calculator
              </h1>
              <p className="mt-2 text-slate-600">
                Intelligent credit estimation for your AI agent architecture
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 px-4 py-2">
              <div className="text-sm font-medium text-blue-900">
                {response
                  ? `Est. Cost: $${response.result.cost_estimate.total_monthly_cost.toFixed(2)}/mo`
                  : 'Ready to calculate'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            {/* Problem Statement Card */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle>Problem Statement</CardTitle>
                <CardDescription>
                  Describe your application requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="problem" className="text-slate-900">
                    Your App Idea
                  </Label>
                  <Textarea
                    id="problem"
                    placeholder="Describe your app idea and what you want to build..."
                    value={problemStatement}
                    onChange={(e) =>
                      setProblemStatement(e.target.value.slice(0, charLimit))
                    }
                    className="min-h-[150px] resize-none border-slate-200"
                  />
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>
                      {charCount}/{charLimit} characters
                    </span>
                    {charCount > charLimit * 0.8 && (
                      <span className="text-amber-600">Approaching limit</span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-slate-600">
                    Try an example:
                  </Label>
                  <div className="space-y-2">
                    {EXAMPLE_PROMPTS.map((example, idx) => (
                      <button
                        key={idx}
                        onClick={() => loadExample(example)}
                        className="w-full rounded-lg border border-slate-200 bg-white p-3 text-left transition hover:bg-blue-50 hover:border-blue-300"
                      >
                        <div className="font-medium text-slate-900">
                          {example.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          Click to load example
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Configuration Card */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle>Configuration</CardTitle>
                <CardDescription>
                  Customize your calculation parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Model Selection */}
                <div className="space-y-2">
                  <Label htmlFor="model" className="text-slate-900">
                    Model
                  </Label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger
                      id="model"
                      className="border-slate-200"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4.1">GPT-5</SelectItem>
                      <SelectItem value="gpt-4.1-mini">GPT-5 Mini</SelectItem>
                      <SelectItem value="gpt-4.1-nano">GPT-5 Nano</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Monthly Sessions Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sessions" className="text-slate-900">
                      Monthly Sessions
                    </Label>
                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                      {monthlySessions[0].toLocaleString()}
                    </span>
                  </div>
                  <Slider
                    id="sessions"
                    min={100}
                    max={10000}
                    step={100}
                    value={monthlySessions}
                    onValueChange={setMonthlySessions}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>100</span>
                    <span>10,000</span>
                  </div>
                </div>

                {/* Queries Per Session Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="queries"
                      className="text-slate-900"
                    >
                      Queries per Session
                    </Label>
                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                      {queriesPerSession[0]}
                    </span>
                  </div>
                  <Slider
                    id="queries"
                    min={1}
                    max={50}
                    step={1}
                    value={queriesPerSession}
                    onValueChange={setQueriesPerSession}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>1</span>
                    <span>50</span>
                  </div>
                </div>
              </CardContent>

              <Separator />

              <CardFooter className="pt-6">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="w-full border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <RotateCw className="mr-2 h-4 w-4" />
                  Reset All
                </Button>
              </CardFooter>
            </Card>

            {/* Calculate Button */}
            <Button
              onClick={handleCalculate}
              disabled={!canCalculate || loading}
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing requirements...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Calculate Estimate
                </>
              )}
            </Button>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">Calculation Error</h3>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                    <Button
                      onClick={handleCalculate}
                      variant="outline"
                      size="sm"
                      className="mt-3 border-red-300 text-red-700 hover:bg-red-50"
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {response ? (
              <>
                {/* Total Cost Badge */}
                <div className="rounded-lg border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-blue-900">
                      Estimated Monthly Cost
                    </p>
                    <div className="mt-2 text-5xl font-bold text-blue-600">
                      ${response.result.cost_estimate.total_monthly_cost.toFixed(2)}
                    </div>
                    <div className="mt-2 text-sm text-blue-700">
                      Confidence: {response.result.cost_estimate.confidence_range}
                    </div>
                    {previousCost && (
                      <div className="mt-3 flex items-center justify-center gap-2 text-sm text-blue-600">
                        {response.result.cost_estimate.total_monthly_cost >
                        previousCost ? (
                          <>
                            <span>↑</span>
                            <span>
                              +$
                              {(
                                response.result.cost_estimate.total_monthly_cost -
                                previousCost
                              ).toFixed(2)}{' '}
                              from previous
                            </span>
                          </>
                        ) : (
                          <>
                            <span>↓</span>
                            <span>
                              -$
                              {(
                                previousCost -
                                response.result.cost_estimate.total_monthly_cost
                              ).toFixed(2)}{' '}
                              from previous
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Architecture Summary */}
                <ArchitectureSummaryCard
                  data={response.result.architecture_summary}
                />

                {/* Cost Breakdown */}
                <CostBreakdownCard data={response.result.cost_estimate} />

                {/* Export Button */}
                <Button
                  onClick={handleExportPDF}
                  variant="outline"
                  size="lg"
                  className="w-full border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export Estimate
                </Button>
              </>
            ) : (
              <div className="rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                <div className="mx-auto w-12 h-12 rounded-lg bg-slate-200 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-slate-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  No estimate yet
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Enter your problem statement and click Calculate to generate
                  an estimate
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

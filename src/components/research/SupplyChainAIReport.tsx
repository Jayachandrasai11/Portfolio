export const SupplyChainAIReport = () => (
  <div className="overflow-y-auto">
    <div className="bg-lime-600 text-white p-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold tracking-widest uppercase opacity-80">Project Report · 2025</span>
        </div>
        <span className="text-[10px] font-mono bg-black/20 px-2 py-1 rounded">Supply Chain AI</span>
      </div>
    </div>

    <div className="p-8 space-y-10">
      <div className="grid grid-cols-4 gap-4">
        <div className="border-l-4 border-lime-500 pl-3">
          <div className="text-xl font-bold text-foreground">₹25Cr</div>
          <div className="text-[10px] text-muted-foreground">Cost Savings</div>
        </div>
        <div className="border-l-4 border-lime-500 pl-3">
          <div className="text-xl font-bold text-lime-400">4×</div>
          <div className="text-[10px] text-muted-foreground">Faster signals</div>
        </div>
        <div className="border-l-4 border-lime-500 pl-3">
          <div className="text-xl font-bold text-foreground">3</div>
          <div className="text-[10px] text-muted-foreground">Validation layers</div>
        </div>
        <div className="border-l-4 border-green-500 pl-3">
          <div className="text-xl font-bold text-green-400">360°</div>
          <div className="text-[10px] text-muted-foreground">Supply visibility</div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-lime-400 mb-1">Section 01</div>
        <h4 className="text-lg font-bold text-foreground mb-2">Why Supply Chains Fail</h4>
        
        <div className="bg-card rounded-lg border border-border overflow-hidden mb-4">
          <div className="bg-lime-600 px-4 py-2">
            <span className="text-xs font-bold uppercase tracking-widest text-white">Problem Statement</span>
          </div>
          <div className="p-4 text-sm text-muted-foreground">
            <p className="mb-3">
              Manufacturing companies frequently incur significant losses due to <strong className="text-foreground">unpredictable demand and inefficient production planning</strong>.
            </p>
            <p className="mb-3">
              Even organizations running SAP primarily rely on historical reports — leaving supply chain decisions <strong className="text-lime-400">reactive rather than proactive</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">🔄</div>
            <div className="text-xs font-semibold text-foreground">Inconsistent Reordering</div>
            <div className="text-[10px] text-muted-foreground">Retailers reorder unpredictably</div>
          </div>
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">👁️</div>
            <div className="text-xs font-semibold text-foreground">Zero Visibility</div>
            <div className="text-[10px] text-muted-foreground">No real-time insight</div>
          </div>
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">📦</div>
            <div className="text-xs font-semibold text-foreground">Overproduction</div>
            <div className="text-[10px] text-muted-foreground">High holding costs</div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-green-400 mb-1">Section 02</div>
        <h4 className="text-lg font-bold text-foreground mb-2">What the Market Offers Today</h4>
        
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 text-muted-foreground">Capability</th>
              <th className="text-left py-2 text-muted-foreground">SAP / Oracle</th>
              <th className="text-left py-2 text-lime-400">This AI System</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="py-2">Sales Velocity Forecasting</td>
              <td className="py-2 text-red-400">✗ Not available</td>
              <td className="py-2 text-green-400">✓ 7-day windows</td>
            </tr>
            <tr className="border-b border-border">
              <td className="py-2">Retailer Behavior Analysis</td>
              <td className="py-2 text-red-400">✗ Not available</td>
              <td className="py-2 text-green-400">✓ Confidence scoring</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div>
        <div className="text-xs font-mono text-green-400 mb-1">Section 04 // SOLUTION</div>
        <h4 className="text-2xl font-bold text-lime-400 mb-2">How the Intelligence Works</h4>

        <div className="bg-gradient-to-r from-lime-900/40 via-card to-green-900/40 rounded-lg border border-lime-500/30 overflow-hidden">
          <div className="p-4 border-b border-lime-500/20">
            <h6 className="text-base font-bold text-white mb-3">B. Sales Velocity & Trend Analysis</h6>
            <div className="space-y-2 text-sm text-white/70">
              <p>• <strong className="text-green-400">7-day & 30-day rolling windows</strong> for demand classification</p>
              <p>• Classifies products as <strong className="text-lime-400">Increasing</strong>, <strong>Stable</strong>, or <strong className="text-red-400">Declining</strong></p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-red-950/30 border border-red-900 rounded-lg p-4">
          <div className="text-xs font-bold text-red-400 uppercase mb-3">❌ Today</div>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>• Reactive historical reporting</li>
            <li>• Stockouts & lost sales</li>
          </ul>
        </div>
        <div className="bg-green-950/30 border border-green-900 rounded-lg p-4">
          <div className="text-xs font-bold text-green-400 uppercase mb-3">✅ With Solution</div>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>• Predictive demand intelligence</li>
            <li>• ₹25Cr cost savings</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border pt-4 text-center">
        <p className="text-[10px] text-muted-foreground">
          AI-Based Production & Demand Intelligence System · 2025
        </p>
      </div>
    </div>
  </div>
);

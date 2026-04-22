export const DeliveryNavigationReport = () => (
  <div className="overflow-y-auto">
    <div className="bg-red-600 text-white p-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold tracking-widest uppercase opacity-80">Industry Research Report · Feb 2026</span>
        </div>
        <span className="text-[10px] font-mono bg-black/20 px-2 py-1 rounded">Confidential</span>
      </div>
    </div>

    <div className="p-8 space-y-10">
      <div className="grid grid-cols-4 gap-4">
        <div className="border-l-4 border-red-500 pl-3">
          <div className="text-xl font-bold text-foreground">₹44,000 Cr</div>
          <div className="text-[10px] text-muted-foreground">Revenue at stake</div>
        </div>
        <div className="border-l-4 border-red-500 pl-3">
          <div className="text-xl font-bold text-foreground">7.7M</div>
          <div className="text-[10px] text-muted-foreground">Gig workers</div>
        </div>
        <div className="border-l-4 border-red-500 pl-3">
          <div className="text-xl font-bold text-foreground">3×</div>
          <div className="text-[10px] text-muted-foreground">Market growth</div>
        </div>
        <div className="border-l-4 border-green-500 pl-3">
          <div className="text-xl font-bold text-green-400">O(1)</div>
          <div className="text-[10px] text-muted-foreground">With solution</div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-red-400 mb-1">Section 01</div>
        <h4 className="text-lg font-bold text-foreground mb-2">What Is the Problem?</h4>
        
        <div className="bg-card rounded-lg border border-border overflow-hidden mb-4">
          <div className="bg-red-600 px-4 py-2">
            <span className="text-xs font-bold uppercase tracking-widest text-white">Problem Statement</span>
          </div>
          <div className="p-4 text-sm text-muted-foreground">
            <p className="mb-3">
              With the rapid growth of on-demand delivery services, <strong className="text-foreground">delivery personnel increasingly face difficulties locating the exact destination inside large gated communities and apartment complexes.</strong>
            </p>
            <p className="mb-3">
              Existing navigation systems like Google Maps guide users <strong className="text-foreground">only up to the main gate</strong> because internal roads and building layouts are private and not publicly mapped. 
            </p>
            <p>
              There is a need for a <strong className="text-green-400">secure, permission-based navigation and access management system</strong> that can guide delivery personnel from the apartment entrance to the exact block and flat.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">🚪</div>
            <div className="text-xs font-semibold text-foreground">GPS Stops at Gate</div>
            <div className="text-[10px] text-muted-foreground">No mapping inside private complexes</div>
          </div>
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">📞</div>
            <div className="text-xs font-semibold text-foreground">3–5 Calls</div>
            <div className="text-[10px] text-muted-foreground">Per delivery to find location</div>
          </div>
          <div className="bg-card/50 p-3 rounded-lg border border-border">
            <div className="text-lg mb-1">⏱️</div>
            <div className="text-xs font-semibold text-foreground">+12 to +25 Mins</div>
            <div className="text-[10px] text-muted-foreground">Extra time wasted</div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-blue-400 mb-1">Section 02</div>
        <h4 className="text-lg font-bold text-foreground mb-2">Real Complaints From Real Users</h4>
        
        <div className="bg-blue-950/30 border border-blue-900 rounded-lg p-3 mb-4 text-xs text-blue-300">
          <strong>How to read:</strong> Green = verified, Orange = forum, Blue = official. Click links to check sources.
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card rounded-lg border border-border p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded bg-[#fc8019] text-white font-bold text-xs flex items-center justify-center">SW</div>
              <div className="text-sm font-semibold text-foreground">Swiggy - Trustpilot</div>
              <span className="ml-auto text-[10px] bg-green-900 text-green-300 px-2 py-0.5 rounded">✓ Verified</span>
            </div>
            <div className="text-xs text-yellow-500 mb-1">⭐☆☆☆☆ 1 Star</div>
            <div className="text-xs bg-red-900/50 text-red-300 px-2 py-0.5 rounded inline-block mb-1 uppercase">Marked Delivered — Never Arrived</div>
            <p className="text-xs text-muted-foreground">"Order incorrectly marked as 'delivered' by delivery partner even though I never received it..."</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded bg-[#f8c000] text-black font-bold text-xs flex items-center justify-center">BL</div>
              <div className="text-sm font-semibold text-foreground">Blinkit - PissedConsumer</div>
              <span className="ml-auto text-[10px] bg-green-900 text-green-300 px-2 py-0.5 rounded">✓ Verified</span>
            </div>
            <div className="text-xs text-muted-foreground mb-1">15,058 total complaints. Only 21% resolved.</div>
            <div className="text-xs bg-red-900/50 text-red-300 px-2 py-0.5 rounded inline-block uppercase">Delivery failures / couldn't locate address</div>
          </div>

          <div className="bg-card rounded-lg border border-blue-900 p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded bg-[#e23744] text-white font-bold text-xs flex items-center justify-center">ZO</div>
              <div className="text-sm font-semibold text-foreground">Zomato Engineering Blog</div>
              <span className="ml-auto text-[10px] bg-blue-900 text-blue-300 px-2 py-0.5 rounded">Official</span>
            </div>
            <div className="text-xs text-blue-400 mb-1 font-semibold">ZOMATO'S OWN ADMISSION</div>
            <p className="text-xs text-muted-foreground">"Mapping actual buildings / societies / offices is a complex task — GPS accuracy relies heavily on customer devices."</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded bg-[#7B2D8B] text-white font-bold text-xs flex items-center justify-center">ZP</div>
              <div className="text-sm font-semibold text-foreground">Zepto - Business Model</div>
              <span className="ml-auto text-[10px] bg-green-900 text-green-300 px-2 py-0.5 rounded">✓ Verified</span>
            </div>
            <div className="text-xs text-purple-400 mb-1 font-semibold">Structural Gap</div>
            <p className="text-xs text-muted-foreground">10-Min Promise vs 200-Metre GPS Blind Spot</p>
          </div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-yellow-400 mb-1">Section 03</div>
        <h4 className="text-lg font-bold text-foreground mb-2">How Much Money Is Involved</h4>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-card rounded-lg border border-red-900 p-3 border-t-4">
            <div className="text-xl font-bold text-red-400">₹20,817 Cr</div>
            <div className="text-[10px] text-muted-foreground">Zomato FY25</div>
          </div>
          <div className="bg-card rounded-lg border border-yellow-900 p-3 border-t-4">
            <div className="text-xl font-bold text-yellow-400">₹13,331 Cr</div>
            <div className="text-[10px] text-muted-foreground">Swiggy FY25</div>
          </div>
          <div className="bg-card rounded-lg border border-blue-900 p-3 border-t-4">
            <div className="text-xl font-bold text-blue-400">₹5,206 Cr</div>
            <div className="text-[10px] text-muted-foreground">Blinkit +126% YoY</div>
          </div>
          <div className="bg-card rounded-lg border border-green-900 p-3 border-t-4">
            <div className="text-xl font-bold text-green-400">₹4,454 Cr</div>
            <div className="text-[10px] text-muted-foreground">Zepto ~100% YoY</div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-4">
          <div className="text-xs font-semibold text-foreground mb-3">Revenue Growth (FY24 → FY25)</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-20 text-xs text-muted-foreground">Blinkit</div>
              <div className="flex-1 h-3 bg-secondary/20 rounded-full overflow-hidden"><div className="h-full w-[100%] bg-green-500 rounded-full"></div></div>
              <div className="text-xs font-bold text-green-400">+126%</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 text-xs text-muted-foreground">Instamart</div>
              <div className="flex-1 h-3 bg-secondary/20 rounded-full overflow-hidden"><div className="h-full w-[93%] bg-blue-500 rounded-full"></div></div>
              <div className="text-xs font-bold text-blue-400">+118%</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 text-xs text-muted-foreground">Zepto</div>
              <div className="flex-1 h-3 bg-secondary/20 rounded-full overflow-hidden"><div className="h-full w-[79%] bg-purple-500 rounded-full"></div></div>
              <div className="text-xs font-bold text-purple-400">~100%</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-orange-400 mb-1">Section 04</div>
        <h4 className="text-lg font-bold text-foreground mb-2">The Real Cost: Time Wasted Per Delivery</h4>

        <div className="bg-card rounded-lg border border-border p-4 mb-3">
          <div className="text-xs font-semibold text-foreground mb-3">Current Delivery Journey</div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-900 text-green-400 flex items-center justify-center text-xs font-bold">1</div>
              <span className="text-green-400">✓ Normal · 3 min</span>
              <span className="text-muted-foreground">Pickup from restaurant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-900 text-green-400 flex items-center justify-center text-xs font-bold">2</div>
              <span className="text-green-400">✓ Normal · 5–10 min</span>
              <span className="text-muted-foreground">Public road → Main gate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-red-900 text-red-400 flex items-center justify-center text-xs font-bold">3</div>
              <span className="text-red-400">❌ Gap Starts · +5–8 min</span>
              <span className="text-muted-foreground">Gate → Correct block/tower</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-red-900 text-red-400 flex items-center justify-center text-xs font-bold">4</div>
              <span className="text-red-400">❌ Lost Time · +3–5 min</span>
              <span className="text-muted-foreground">Customer calls → Wrong tower</span>
            </div>
          </div>
        </div>

        <div className="bg-red-950/30 border border-red-900 rounded-lg p-4">
          <div className="text-2xl font-bold text-red-400">+12 to +25 minutes</div>
          <div className="text-xs text-muted-foreground">Extra time per apartment delivery</div>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono text-primary mb-1">Section 06 // SOLUTION</div>
        <h4 className="text-2xl font-bold text-primary mb-2">The Proposed Solution</h4>

        <div className="bg-gradient-to-r from-primary/20 via-card to-secondary/20 rounded-lg border border-primary/30 overflow-hidden">
          <div className="bg-primary/10 p-4 border-b border-primary/20">
            <h5 className="text-lg font-bold text-primary">Secure, Permission-Based Last-Mile Navigation System</h5>
            <p className="text-xs text-white/60 mt-1">A private map layer — built on top of existing navigation — that maps the internal layout of gated communities with permission from residents and society admins.</p>
          </div>

          <div className="p-4 border-b border-primary/20">
            <h6 className="text-base font-bold text-white mb-3">How It Works — Technical Overview</h6>
            <div className="space-y-3 text-sm text-white/70">
              <p><strong className="text-green-400">1. Society Onboarding:</strong> Society admin uploads block/tower/floor layout via secure dashboard.</p>
              <p><strong className="text-green-400">2. Order Initiation:</strong> System generates a time-limited JWT token valid for navigation during delivery window.</p>
              <p><strong className="text-green-400">3. Navigation Handoff:</strong> Delivery app receives step-by-step path: "Gate → B-Block → Lift → 3rd Floor → Flat 3C".</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-red-950/30 border border-red-900 rounded-lg p-4">
          <div className="text-xs font-bold text-red-400 uppercase mb-3">❌ Today</div>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>• GPS stops at main gate</li>
            <li>• 3–5 calls per delivery</li>
            <li>• Worker enters wrong block</li>
          </ul>
        </div>
        <div className="bg-green-950/30 border border-green-900 rounded-lg p-4">
          <div className="text-xs font-bold text-green-400 uppercase mb-3">✅ With Solution</div>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>• Direct guidance to flat</li>
            <li>• Zero calls needed</li>
            <li>• Better ratings</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border pt-4 text-center">
        <p className="text-[10px] text-muted-foreground">
          Research Report · February 2026
        </p>
      </div>
    </div>
  </div>
);

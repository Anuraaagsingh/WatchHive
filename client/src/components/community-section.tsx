import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CommunitySection() {
  return (
    <section className="bg-dark-700 rounded-xl p-6 sm:p-8 mx-4 sm:mx-0" data-testid="community-section">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center justify-center" data-testid="community-title">
          <span className="mr-3 text-accent-purple text-2xl sm:text-3xl">💬</span>
          Join Our Community
        </h2>
        <div className="mb-6">
          <div className="text-3xl sm:text-4xl font-bold text-accent-blue mb-2" data-testid="community-brand">hexa</div>
          <p className="text-dark-200 text-sm sm:text-base">Join our growing community!</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 sm:mb-8">
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-accent-green" data-testid="community-online">43</div>
            <div className="text-xs sm:text-sm text-dark-300">Online</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-accent-yellow" data-testid="community-idle">26</div>
            <div className="text-xs sm:text-sm text-dark-300">Idle</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-red-500" data-testid="community-dnd">31</div>
            <div className="text-xs sm:text-sm text-dark-300">Do Not Disturb</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-accent-blue" data-testid="community-total">280</div>
            <div className="text-xs sm:text-sm text-dark-300">Total Members</div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button className="bg-accent-purple hover:bg-purple-600 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base transition-colors" data-testid="join-server-button">
            <span className="mr-2">💬</span>
            Join Main Server
          </Button>
          <Button variant="outline" className="bg-dark-600 hover:bg-dark-500 border-dark-500 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base transition-colors" data-testid="get-tag-button">
            <span className="mr-2">🏷️</span>
            Get Hexa Tag
          </Button>
        </div>
      </div>
    </section>
  );
}
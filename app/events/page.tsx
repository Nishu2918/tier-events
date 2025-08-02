import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { createClient } from "@/utils/supabase/createClient";
import Image from "next/image";

export default async function EventsPage() {
  const { userId } = await auth();

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700 text-lg">
        Please log in to view events.
      </div>
    );
  }

  const user = await clerkClient.users.getUser(userId);
  const userTier = ((user?.publicMetadata?.tier as string) || "free").toLowerCase();

  const supabase = createClient();

  const tierOrder = ["free", "silver", "gold", "platinum"];
  const allowedTiers = tierOrder.slice(0, tierOrder.indexOf(userTier) + 1);

  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .in("tier", allowedTiers)
    .order("event_date", { ascending: true });

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600 text-lg">
        Error loading events: {error.message}
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-600 text-lg">
        No events available for your tier.
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        🎉 Welcome to Tier Events!
      </h1>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden transition hover:shadow-xl">
            <div className="relative w-full h-40">
              <Image
                src={event.image_url}
                alt={event.title}
                width={300}
                height={200}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold mb-1">{event.title}</h2>
              <p className="text-gray-700 text-sm mb-2">{event.description}</p>
              <p className="text-sm text-gray-500 mb-2">
                {event.event_date
                  ? new Date(event.event_date).toLocaleString()
                  : "No date provided"}
              </p>
              <span
                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                  event.tier === "gold"
                    ? "bg-yellow-500 text-white"
                    : event.tier === "silver"
                    ? "bg-gray-500 text-white"
                    : event.tier === "free"
                    ? "bg-green-500 text-white"
                    : "bg-purple-600 text-white"
                }`}
              >
                {event.tier.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

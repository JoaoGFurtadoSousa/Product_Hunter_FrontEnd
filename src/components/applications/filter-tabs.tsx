"use client";

import { Clock, Flame, TrendingUp } from "lucide-react";
import { memo } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ApplicationSort } from "@/types/application";

const filters: Array<{
  value: ApplicationSort;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: "featured", label: "Em destaque", icon: Flame },
  { value: "recent", label: "Mais recentes", icon: Clock },
  { value: "votes", label: "Mais votados", icon: TrendingUp },
];

type FilterTabsProps = {
  value: ApplicationSort;
  onChange: (value: ApplicationSort) => void;
};

function FilterTabsComponent({ value, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-3" role="tablist" aria-label="Ordenação de apps">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isActive = value === filter.value;

        return (
          <Button
            key={filter.value}
            role="tab"
            aria-selected={isActive}
            variant={isActive ? "default" : "outline"}
            onClick={() => onChange(filter.value)}
            className={cn(!isActive && "text-[#475467]")}
          >
            <Icon className="h-4 w-4" />
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}

export const FilterTabs = memo(FilterTabsComponent);

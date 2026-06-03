"use client";

import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { memo, useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getLikesCount, useLikeApplication } from "@/hooks/use-applications";
import { cn, getInitials } from "@/lib/utils";
import type { Application, Category, UserSummary } from "@/types/application";

type ApplicationCardProps = {
  application: Application;
};

function ApplicationCardComponent({ application }: ApplicationCardProps) {
  const likeMutation = useLikeApplication();
  const title = application.name ?? application.title;
  const image = application.logo ?? application.image ?? application.icon;
  const allCategories = useMemo(() => getCategories(application), [application]);
  const categories = allCategories.slice(0, 2);
  const users = useMemo(() => getUsers(application).slice(0, 3), [application]);
  const commentsCount =
    application.reviews_count ?? application.comments_count ?? application.reviews?.length ?? 0;
  const liked = application.is_liked ?? application.liked ?? false;

  return (
    <article className="grid min-h-[214px] gap-5 rounded-2xl border border-[#eaecf0] bg-white p-5 shadow-[0_14px_40px_rgba(16,24,40,0.06)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_48px_rgba(16,24,40,0.1)] sm:grid-cols-[148px_1fr] sm:p-6">
      <div className="relative h-24 w-24 overflow-hidden rounded-3xl bg-[#101828] shadow-inner sm:h-36 sm:w-36">
        {image ? (
          <Image src={image} alt={title} fill sizes="144px" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ff4d2e] via-[#7c3aed] to-[#0f172a] text-4xl font-black text-white">
            {title?.[0]?.toUpperCase() ?? "A"}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-5">
        <div>
          <h2 className="line-clamp-1 text-2xl font-extrabold tracking-[0] text-[#090b1a]">
            {title}
          </h2>
          <p className="mt-2 line-clamp-2 max-w-xl text-base leading-7 text-[#475467]">
            {application.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <span
                key={`${category.name}-${index}`}
                className={cn(
                  "rounded-full px-3 py-1 text-sm font-medium",
                  index === 0
                    ? "bg-[#f4efff] text-[#6d28d9]"
                    : "bg-[#eef6ff] text-[#175cd3]"
                )}
              >
                {category.name}
              </span>
            ))}
            {allCategories.length > 2 ? (
              <span className="rounded-full border border-[#eaecf0] px-3 py-1 text-sm font-medium text-[#475467]">
                +{allCategories.length - 2}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button
            variant="outline"
            size="sm"
            aria-label={liked ? "Remover like" : "Curtir app"}
            disabled={likeMutation.isPending}
            onClick={() => likeMutation.mutate(application.id)}
            className={cn("text-[#ff4d2e]", liked && "bg-[#fff3ef]")}
          >
            <Heart className={cn("h-5 w-5", liked && "fill-current")} />
            {getLikesCount(application)}
          </Button>

          <div className="flex items-center gap-4 text-sm text-[#475467]">
            <div className="flex -space-x-2">
              {users.length ? (
                users.map((user, index) => {
                  const name = user.name ?? user.username ?? user.email ?? "Usuário";
                  return (
                    <Avatar key={`${name}-${index}`} className="h-8 w-8">
                      <AvatarImage src={user.avatar ?? user.image} alt={name} />
                      <AvatarFallback>{getInitials(name)}</AvatarFallback>
                    </Avatar>
                  );
                })
              ) : (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>AH</AvatarFallback>
                </Avatar>
              )}
            </div>
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              {commentsCount} comentários
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export const ApplicationCard = memo(ApplicationCardComponent);

function getCategories(application: Application): Category[] {
  const rawCategories = [
    ...(application.categories ?? []),
    ...(application.tags ?? []),
    application.category,
  ].filter(Boolean);

  return rawCategories.reduce<Category[]>((categories, category) => {
    if (!category) return categories;

    categories.push(
      typeof category === "string" ? { id: category, name: category } : category
    );

    return categories;
  }, []);
}

function getUsers(application: Application): UserSummary[] {
  const reviewUsers =
    application.reviews?.map((review) => review.user).filter(Boolean) ?? [];

  return [...(application.users ?? []), ...reviewUsers] as UserSummary[];
}

"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stops = [
  {
    name: "React",
    detail: "The page asks for products",
    icon: "/stack/react.svg",
  },
  {
    name: "TanStack Query",
    detail: "Tracks and caches the request",
    icon: "/stack/tanstack-query.svg",
  },
  {
    name: "Next.js",
    detail: "Answers from src/app/api",
    icon: "/stack/nextjs.svg",
    adapt: true,
  },
];

type Product = { id: number; title: string };

async function getProducts() {
  const start = performance.now();
  const response = await fetch("/api/products");
  if (!response.ok) throw new Error(`The API answered ${response.status}`);
  const { products }: { products: Product[] } = await response.json();
  return {
    products,
    code: response.status,
    ms: Math.round(performance.now() - start),
  };
}

// Shows the route a request takes through the stack, with its real result.
export function RequestPath() {
  const [count, setCount] = useState(1);
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    retry: false,
  });

  const send = () => {
    setCount(count + 1);
    refetch();
  };

  return (
    <section
      aria-labelledby="request-title"
      className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm sm:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="request-title" className="text-2xl font-semibold">
          Follow a request through your app
        </h2>
        <Button size="lg" onClick={send} disabled={isFetching}>
          Send a request
        </Button>
      </div>

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="absolute top-8 right-8 left-8 hidden h-px bg-border sm:block"
        >
          <span
            key={count}
            className="absolute -top-1 size-2.25 -translate-x-1/2 animate-travel rounded-full bg-foreground motion-reduce:hidden"
          />
        </div>
        <ol className="relative flex flex-col gap-6 sm:flex-row sm:justify-between">
          {stops.map(({ name, detail, icon, adapt }) => (
            <li
              key={name}
              className="flex items-center gap-4 sm:max-w-56 sm:flex-col sm:items-start sm:not-first:not-last:items-center sm:not-first:not-last:text-center sm:last:items-end sm:last:text-right"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-lg border bg-background">
                <Image
                  src={icon}
                  alt=""
                  width={36}
                  height={36}
                  className={cn("size-9", adapt && "dark:invert")}
                />
              </span>
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted-foreground">
                  {detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="status"
        className="mt-10 flex min-h-14 flex-wrap items-center gap-2 border-t pt-6"
      >
        {isError ? (
          <p>
            No answer. Check src/app/api/products/route.ts, then send another
            request.
          </p>
        ) : (
          data && (
            <>
              <Badge className="tabular-nums">
                {data.code} in {data.ms} ms
              </Badge>
              {data.products.map(({ id, title }) => (
                <Badge key={id} variant="secondary">
                  {title}
                </Badge>
              ))}
            </>
          )
        )}
      </div>
    </section>
  );
}

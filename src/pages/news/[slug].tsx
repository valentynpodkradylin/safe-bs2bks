import type { GetStaticPaths, GetStaticProps } from "next"
import Head from "next/head"
import Image from "next/image"
import Link from "next/link"
import { useTranslation } from "next-i18next"
import { serverSideTranslations } from "next-i18next/serverSideTranslations"
import { Box, Container, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { LanguageSwitcher } from "@/components/ui"
import { events } from "@/data/events"

type Props = { event: typeof events[number], locale: string }

export default function NewsArticle({ event, locale }: Props) {
  const { t } = useTranslation("common")
  const { slug, photos, count, size } = event
  const title = t(`news.${slug}.title`)
  const lead = t(`news.${slug}.lead`)
  const paragraphs = t(slug, { ns: "articles", returnObjects: true }) as (string | string[] | { heading: string })[]
  const path = `/news/${slug}`
  const origin = "https://safe-bs2bks.vercel.app"
  const canonical = origin + (locale === "uk" ? "/uk" : "") + path
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={lead} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={lead} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${origin}${path}/${photos[0]}.webp`} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={origin + path} />
        <link rel="alternate" hrefLang="uk" href={origin + "/uk" + path} />
      </Head>
      <Box as="header" bg="ocean.900" color="white">
        <Flex maxW="5xl" mx="auto" px={5} py={3} align="center" justify="space-between">
          <Link href="/#news">← {t("news.label")}</Link>
          <LanguageSwitcher />
        </Flex>
      </Box>
      <Box as="main" bg="#fafbf8" color="slate.900">
        <Container as="article" maxW="5xl" py={{ base: 8, md: 16 }}>
          <Stack maxW="68ch" mx="auto" gap={5} lineHeight="1.75" fontSize={{ base: "md", md: "lg" }}>
            <Text fontWeight="semibold" color="aqua.700">{t(`news.${slug}.date`)}</Text>
            <Heading as="h1" fontFamily="Georgia, serif" fontWeight="normal" fontSize="clamp(2.2rem, 4.8vw, 4.4rem)" letterSpacing="-0.035em" lineHeight="1.06" textWrap="balance">{title}</Heading>
            <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="medium" borderInlineStart="3px solid" borderColor="aqua.600" ps={4} my={2}>{lead}</Text>
            {paragraphs.map((block, i) => {
              if (typeof block === "string") return <Text key={i}>{block}</Text>
              if (!Array.isArray(block)) return <Heading as="h2" key={i} size="xl" mt={4}>{block.heading}</Heading>
              return (
                <Box as="ul" key={i} ps={8} pe={4} py={3} bg="#edf4f0" listStyleType="disc">
                  {block.map(item => {
                    const separator = item.indexOf(" — ")
                    return <Box as="li" key={item} my={2}>{separator < 0 ? item : <><strong>{item.slice(0, separator)}</strong>{item.slice(separator)}</>}</Box>
                  })}
                </Box>
              )
            })}
          </Stack>
          <Heading as="h2" mt={10} mb={4}>{t("news.gallery")}</Heading>
          <SimpleGrid columns={{ base: 2, md: 3 }} gap={3}>
            {photos.map((photo, i) => (
              <Box key={photo} position="relative" aspectRatio={4/3}>
                <a href={`${path}/${photo}.webp`}>
                  <Image src={`${path}/${photo}.webp`} alt={`${t("news.gallery")} — ${i + 1}`} fill
                    sizes="(max-width: 768px) 46vw, 320px" style={{ objectFit: "cover", borderRadius: 6 }} />
                </a>
              </Box>
            ))}
          </SimpleGrid>
          <Text mt={5} color="aqua.700" textDecoration="underline">
            <a href={`${path}/photos.zip`} download>{t("news.album", { count, size: size.toLocaleString(locale) })}</a>
          </Text>
        </Container>
      </Box>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = ({ locales = ["en", "uk"] }) => ({
  paths: locales.flatMap(locale => events.map(({ slug }) => ({ params: { slug }, locale }))),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({ params, locale = "en" }) => {
  const event = events.find(item => item.slug === params?.slug)
  if (!event) return { notFound: true }
  return { props: { event, locale, ...(await serverSideTranslations(locale, ["common", "articles"])) } }
}

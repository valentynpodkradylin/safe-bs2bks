import Image from "next/image"
import Link from "next/link"
import { events } from "@/data/events"
import { useTranslation } from "next-i18next"
import { Box, BoxProps, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react"
import { SectionHeader } from "../ui"

const cardStyles: BoxProps = {
  borderTop: "1px solid",
  borderColor: "slate.300",
  pt: 3,
  overflow: "hidden",
}

const newsItems = [
  { key: "kickoff", image: "/news/IMG_0182.jpg" },
  { key: "sampling", image: "/news/IMG_0194.jpg" },
  { key: "workshop", image: "/news/IMG_0204.jpg" },
]

export const News = () => {
  const { t } = useTranslation("common")

  return (
    <Box as="section" id="news" mb={{ base: 10, md: 24 }}>
      <SectionHeader label={t("news.label")} title={t("news.latest")} />
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} mb={12}>
        {events.map(({ slug, photos }) => (
          <Box as="article" key={slug} bg="white" border="1px solid" borderColor="slate.200" borderRadius="md" overflow="hidden">
            <Link href={`/news/${slug}`}>
              <Box position="relative" aspectRatio={1.9} overflow="hidden">
                <Image src={`/news/${slug}/${photos[0]}.webp`} alt="" fill sizes="(max-width: 768px) 100vw, 540px" style={{ objectFit: "cover" }} />
              </Box>
              <Box p={{ base: 4, md: 6 }}>
                <Text mb={2} fontSize="sm" fontWeight="bold" color="aqua.700">{t(`news.${slug}.date`)}</Text>
                <Heading as="h3" size="xl" letterSpacing="-0.025em" _hover={{ textDecoration: "underline" }}>{t(`news.${slug}.title`)}</Heading>
              </Box>
            </Link>
          </Box>
        ))}
      </SimpleGrid>
      <Heading as="h3" mb={6}>{t("news.title")}</Heading>
      <SimpleGrid columns={{ base: 1, lg: 3 }} gap={{ base: 8, lg: 6 }}>
        {newsItems.map((item) => (
          <Box as="article" key={item.key} {...cardStyles} display={{ sm: "grid", lg: "block" }} gridTemplateColumns="2fr 3fr" gap={5}>
            <Box position="relative" aspectRatio={1.65} borderRadius="md" overflow="hidden">
              <Image
                src={item.image}
                alt={t(`news.items.${item.key}.title`)}
                fill
                sizes="(max-width: 480px) 100vw, (max-width: 992px) 40vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Flex direction="column" gap={{ base: 2, md: 3 }} pt={{ base: 4, sm: 0, lg: 4 }}>
              <Text color="aqua.700" fontSize={{ base: "xs", md: "sm" }} fontWeight="semibold">
                {t(`news.items.${item.key}.date`)}
              </Text>
              <Heading as="h3" size={{ base: "sm", md: "md" }} lineHeight="shorter">
                {t(`news.items.${item.key}.title`)}
              </Heading>
              <Text color="slate.600" fontSize={{ base: "sm", md: "md" }}>
                {t(`news.items.${item.key}.description`)}
              </Text>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

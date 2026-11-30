import NextLink from "next/link"
import { useRouter } from "next/router"
import { Button, HStack } from "@chakra-ui/react"

export const LanguageSwitcher = () => {
  const { locale, pathname, asPath, query } = useRouter()

  return (
    <HStack gap={1}>
      <Button
        size="sm"
        variant={locale === "en" ? "solid" : "ghost"}
        bg={locale === "en" ? "whiteAlpha.200" : "transparent"}
        color="white"
        _hover={{ bg: "whiteAlpha.300" }}
        asChild
        px={3}
        fontWeight={locale === "en" ? "bold" : "normal"}
      >
        <NextLink href={{ pathname, query }} as={asPath} locale="en" hrefLang="en">EN</NextLink>
      </Button>
      <Button
        size="sm"
        variant={locale === "uk" ? "solid" : "ghost"}
        bg={locale === "uk" ? "whiteAlpha.200" : "transparent"}
        color="white"
        _hover={{ bg: "whiteAlpha.300" }}
        asChild
        px={3}
        fontWeight={locale === "uk" ? "bold" : "normal"}
      >
        <NextLink href={{ pathname, query }} as={asPath} locale="uk" hrefLang="uk">UA</NextLink>
      </Button>
    </HStack>
  )
}


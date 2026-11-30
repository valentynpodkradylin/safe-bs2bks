import { useState, useEffect } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { useTranslation } from "next-i18next";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  IconButton,
  Link,

  Text,
} from "@chakra-ui/react";
import { GoogleIcon, LanguageSwitcher } from "../ui";

const navLinks = [
  { id: "about", key: "about" },
  { id: "objectives", key: "objectives" },
  { id: "news", key: "news" },
  { id: "partners", key: "partners" },
  { id: "outputs", key: "results" },
  { id: "contacts", key: "contacts" },
];

export const Hero = () => {
  const { t } = useTranslation("common");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const title = t("hero.title");
  const firstWord = title.split(" ")[0];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Sticky Header */}
      <Box
        as="nav"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        bg={
          isScrolled || mobileMenuOpen ? "rgba(18, 50, 73, 0.8)" : "transparent"
        }
        backdropFilter={isScrolled || mobileMenuOpen ? "blur(12px)" : "none"}
        transition="all 0.3s ease"
      >
        <Container maxW="6xl" px={{ base: 4, md: 6 }}>
          <Flex
            align="center"
            justify="space-between"
            py={3}
            gap={{ base: 2, md: 4 }}
          >
            {/* Logo */}
            <HStack
              gap={{ base: 2, md: 4 }}
              align="center"
              as="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              cursor="pointer"
            >
              <Box
                bg="rgba(255, 255, 255, 0.8)"
                border="1px solid"
                borderColor="whiteAlpha.700"
                backdropFilter="blur(14px)"
                borderRadius="xl"
                px={2}
                py={1}
                boxShadow="0 8px 18px rgba(0, 0, 0, 0.24)"
              >
                <Image
                  src="/logos/safe-bs2bks-logo-mini.png"
                  alt="SAFE-BS2BKS mini logo"
                  width={128}
                  height={44}
                  style={{
                    height: "auto",
                    width: "auto",
                    maxWidth: "116px",
                    filter:
                      "contrast(1.12) saturate(1.1) drop-shadow(0 2px 5px rgba(0,0,0,0.2))",
                  }}
                />
              </Box>
            </HStack>

            {/* Navigation Links - Desktop */}
            <HStack
              display={{ base: "none", lg: "flex" }}
              gap={5}
              fontWeight="medium"
              fontSize="sm"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={`#${link.id}`}
                  color="whiteAlpha.900"
                  _hover={{ color: "aqua.300" }}
                  transition="color 0.2s"
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
            </HStack>

            {/* Right side controls */}
            <HStack gap={2}>
              <LanguageSwitcher />
              <Button
                asChild
                variant="solid"
                bg="aqua.400"
                color="ocean.900"
                _hover={{ bg: "aqua.300" }}
                borderRadius="pill"
                size="sm"
                display={{ base: "none", lg: "flex" }}
              >
                <NextLink href="#contacts">{t("nav.contact")}</NextLink>
              </Button>

              {/* Burger Menu Button - Mobile */}
              <IconButton
                display={{ base: "flex", lg: "none" }}
                aria-label="Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                variant="ghost"
                color="white"
                size="md"
                _hover={{ bg: "whiteAlpha.200" }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                bg={!isScrolled && !mobileMenuOpen ? "transparent" : undefined}
              >
                <GoogleIcon
                  name={mobileMenuOpen ? "close" : "menu"}
                  fontSize="24px"
                />
              </IconButton>
            </HStack>
          </Flex>
        </Container>
        <Box
          display={{ base: mobileMenuOpen ? "block" : "none", lg: "none" }}
          id="mobile-navigation"
          position="absolute"
          top="100%"
          left={0}
          right={0}
          zIndex={99}
          bg="ocean.900"
          backdropFilter="blur(12px)"
        >
          <Container maxW="6xl" px={4} py={3}>
            <Flex gap={2} flexWrap="wrap" justify="center">
              {navLinks.map((link) => (
                <Button
                  key={link.id}
                  asChild
                  variant="outline"
                  borderColor="whiteAlpha.400"
                  color="white"
                  borderRadius="pill"
                  _hover={{ bg: "whiteAlpha.200", borderColor: "white" }}
                  size="sm"
                >
                  <NextLink href={`#${link.id}`} onClick={closeMobileMenu}>
                    {t(`nav.${link.key}`)}
                  </NextLink>
                </Button>
              ))}
            </Flex>
          </Container>
        </Box>
      </Box>

      <Box as="header" className="sea-cover">
        <Image src="/sea-cover.webp" alt="" fill priority sizes="100vw" className="sea-cover-photo" />
        <Container maxW="6xl" className="sea-cover-inner">
          <Text className="sea-kicker">{t("hero.subtitle")}</Text>
          <Heading as="h1" className="sea-title">
            <em>{firstWord}</em>{title.slice(firstWord.length)}
          </Heading>
          <Text className="sea-intro">{t("hero.description")}</Text>
          <Flex gap={2} flexWrap="wrap" mt={6}>
            {navLinks.map(link => (
              <NextLink key={link.id} className="sea-link" href={`#${link.id}`}>
                {t(`nav.${link.key}`)}
              </NextLink>
            ))}
          </Flex>
        </Container>
        <Box className="sea-partners">
          <Container maxW="6xl" className="sea-partner-row">
            <Image src="/logos/safe-bs2bks-logo.png" alt="SAFE-BS2BKS logo" width={92} height={92} />
            <Image src="/logos/cbss-logo.png" alt="BALTIC Sea States logo" width={88} height={76} />
            <Image src="/logos/project-support-facility-logo.png" alt="Project Support Facility logo" width={96} height={96} />
          </Container>
        </Box>
      </Box>
    </>
  );
};

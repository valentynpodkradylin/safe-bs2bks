import { Box, Heading, Text } from "@chakra-ui/react"

interface SectionHeaderProps {
  label: string
  title: string
}

export const SectionHeader = ({ label, title }: SectionHeaderProps) => (
  <Box mb={{ base: 6, md: 10 }} borderTop="1px solid" borderColor="slate.300" pt={{ base: 4, md: 6 }}>
    <Text
      color="aqua.700"
      display="flex"
      alignItems="center"
      gap={3}
      textTransform="uppercase"
      letterSpacing="0.1em"
      _before={{ content: '""', width: "1.75rem", height: "2px", bg: "currentColor" }}
      fontWeight="semibold"
      fontSize="xs"
      mb={{ base: 2, md: 3 }}
    >
      {label}
    </Text>
    <Heading as="h2" fontSize="clamp(1.9rem, 3.6vw, 3.45rem)" lineHeight="1.12" maxW="32ch" color="ocean.900" letterSpacing="-0.035em" textWrap="balance">
      {title}
    </Heading>
  </Box>
)


import { Box, Heading, Text } from "@chakra-ui/react"

interface SectionHeaderProps {
  label: string
  title: string
}

export const SectionHeader = ({ label, title }: SectionHeaderProps) => (
  <Box mb={{ base: 6, md: 10 }}>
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
    <Heading as="h2" size={{ base: "xl", md: "2xl" }} color="ocean.900" letterSpacing="-0.025em" textWrap="balance">
      {title}
    </Heading>
  </Box>
)


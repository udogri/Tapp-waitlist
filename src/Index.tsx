import { useState } from "react";
import {
    Box,
    Flex,
    Text,
    Input,
    Button,
    VStack,
    HStack,
    List,
    ListItem,
    InputGroup,
    InputLeftElement,
    chakra,
} from "@chakra-ui/react";
import { AiOutlineMail } from "react-icons/ai";
import { IoIosCheckmark } from "react-icons/io";
import waitlistBg from "./assets/WaitlistSection.png";
import { useAuthToast } from "./components/UseToast";

// ------------------------------------------------------------------
// Types
// ------------------------------------------------------------------


// ------------------------------------------------------------------
// Left-column sub-components
// ------------------------------------------------------------------

const EarlyAccessBadge = () => (
    <Text
        fontSize="11px"
        fontWeight="700"
        letterSpacing="0.12em"
        color="#FFEE8C"
        textTransform="uppercase"
        mb={4}
    >
        Early Access
    </Text>
);

const Headline = () => (
    <VStack align="flex-start" spacing={0} mb={6}>
        {["Be First to", "Experience"].map((line) => (
            <Text
                key={line}
                fontSize={{ base: "38px", md: "48px", lg: "54px" }}
                fontWeight="800"
                lineHeight="1.1"
                color="white"
                fontFamily="'Sora', sans-serif"
            >
                {line}
            </Text>
        ))}
        {["Borderless", "Finance"].map((line) => (
            <Text
                key={line}
                fontSize={{ base: "38px", md: "48px", lg: "54px" }}
                fontWeight="800"
                lineHeight="1.1"
                color="#FFEE8C"
                fontFamily="'Sora', sans-serif"
            >
                {line}
            </Text>
        ))}
    </VStack>
);

const BodyCopy = () => (
    <Text color="whiteAlpha.700" fontSize="15px" lineHeight="1.7" mb={10}>
        Join thousands on our waitlist and get exclusive early access to TAPP.
        Experience instant global transfers, multi-currency wallets, and No hidden
        fees.
    </Text>
);

const TrustBadges = () => (
    <HStack spacing={6} flexWrap="wrap">
        {["Built for global payments", "Secure & Encrypted"].map((label) => (
            <HStack key={label} spacing={2}>
                <Box
                    w="32px"
                    h="32px"
                    borderRadius="full"
                    bg="#FFFFFF1A"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Box
                        w="16px"
                        h="16px"
                        borderRadius="full"
                        border="1.5px solid"
                        borderColor="#FFEE8C"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <IoIosCheckmark fontSize="14px" color="#FFEE8C" />
                    </Box>
                </Box>
                <Text color="#FFFFFFE5" fontSize="13px">
                    {label}
                </Text>
            </HStack>
        ))}
    </HStack>
);

// ------------------------------------------------------------------
// Waitlist card
// ------------------------------------------------------------------

interface WaitlistCardProps {
    email: string;
    setEmail: (v: string) => void;
    onSubmit: () => void;
    loading: boolean;
}

const WaitlistCard = ({ email, setEmail, onSubmit, loading }: WaitlistCardProps) => (
    <Box
        bg="white"
        borderRadius="28px"
        p={{ base: 7, md: "40px" }}
        w={{ base: "100%", md: "500px" }}
        flexShrink={0}
        boxShadow="0 32px 80px rgba(0,0,0,0.35)"
    >
        {/* Heading */}
        <Text
            fontSize="28px"
            fontWeight="800"
            color="gray.900"
            mb="6px"
            fontFamily="'Sora', sans-serif"
        >
            Join the Waitlist
        </Text>
        <Text fontSize="14px" color="gray.500" mb={7} lineHeight="1.6">
            Get notified when we launch and receive exclusive{" "}
            <chakra.br display={{ base: "none", md: "inline" }} />
            benefits.
        </Text>

        {/* Email input — pill-shaped */}
        <InputGroup mb="14px">
            <InputLeftElement pointerEvents="none" h="full" pl="16px">
                <AiOutlineMail color="#99A1AF" size={18} />
            </InputLeftElement>
            <Input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSubmit()}
                border="1.5px solid"
                borderColor="gray.200"
                borderRadius="16px"
                h="56px"
                pl="44px"
                fontSize="15px"
                color="gray.800"
                _placeholder={{ color: "gray.400" }}
                _focus={{
                    borderColor: "#FFEE8C",
                    boxShadow: "0 0 0 3px rgba(255,238,140,0.35)",
                    outline: "none",
                }}
                bg="white"
            />
        </InputGroup>

        {/* CTA button — fully pill-shaped */}
        <Button
            w="full"
            h="56px"
            bg="#FFEE8C"
            color="gray.900"
            fontWeight="700"
            fontSize="16px"
            borderRadius="16px"
            _hover={{
                bg: "#FFE84A",
                transform: "translateY(-1px)",
                boxShadow: "0 8px 24px rgba(255,238,140,0.55)",
            }}
            _active={{ bg: "#F5D800", transform: "translateY(0)" }}
            transition="all 0.18s ease"
            onClick={onSubmit}
            isLoading={loading}
            loadingText="Joining…"
            mb="14px"
        >
            Join Waitlist
        </Button>

        {/* Social proof pill */}
        <Flex
            align="center"
            bg="#0000000D"
            borderRadius="full"
            px="30px"
            py="18px"
            mb={7}
            gap="10px"
        >
            {/* Custom overlapping avatar stack */}
            <Flex align="center" flexShrink={0}>
                {[
  { initials: "JD", bg: "#FFEE8C", color: "black" },
  { initials: "SK", bg: "#431B9D", color: "white" }, // 👈 fix here
  { initials: "AM", bg: "#E5E7EB", color: "#364153" },
].map(({ initials, bg, color }, i) => (
  <Box
    key={initials}
    w="32px"
    h="32px"
    borderRadius="full"
    bg={bg}
    border="2px solid white"
    display="flex"
    alignItems="center"
    justifyContent="center"
    ml={i === 0 ? 0 : "-8px"}
    zIndex={4 + i}
  >
    <Text
      fontSize="10px"
      fontWeight="700"
      color={color} // 👈 apply here
      lineHeight="1"
    >
      {initials}
    </Text>
  </Box>
))}
                {/* +2K chip */}
                <Box
                    h="32px"
                    w="32px"
                    borderRadius="full"
                    bg="#F8F8F8"
                    border="2px solid white"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    px="7px"
                    ml="-8px"
                    zIndex={10}
                >
                    <Text fontSize="10px" fontWeight="700" color="#101828" lineHeight="1">
                        +2K
                    </Text>
                </Box>
            </Flex>

            <Text fontSize="13px" color="gray.600" fontWeight="500">
                Join{" "}
                <chakra.span fontWeight="700" color="gray.800">
                    2,000+
                </chakra.span>{" "}
                people on the waitlist
            </Text>
        </Flex>

        {/* Divider */}
        <Box borderTop="1px solid" borderColor="gray.100" mb={5} />

        {/* Benefits list */}
        <Text fontSize="13px" fontWeight="700" color="gray.800" mb="12px">
            Early access members get:
        </Text>
        <List spacing="10px" mb={7}>
            {[
                "Priority onboarding and dedicated support",
                "Exclusive launch promotions and bonuses",
                "First access to new features",
            ].map((item) => (
                <ListItem key={item} display="flex" alignItems="center" gap="10px">
                    <Box
                        w="7px"
                        h="7px"
                        borderRadius="full"
                        bg="#431B9D"
                        flexShrink={0}
                    />
                    <Text fontSize="14px" color="#364153" lineHeight="1.5">
                        {item}
                    </Text>
                </ListItem>
            ))}
        </List>

        {/* Fine print */}
        <Text fontSize="11px" color="#6A7282" lineHeight="1.6">
            By joining, you agree to receive updates from TAPP. Unsubscribe anytime.
        </Text>
    </Box>
);

// ------------------------------------------------------------------
// Main component
// ------------------------------------------------------------------

export default function WaitlistSection() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
  const { showToast } = useAuthToast();

    const handleSubmit = async () => {
        const trimmed = email.trim();

        if (!trimmed) {
            showToast({
                message: "Please enter your email address.",
                status: "warning",
                duration: 3000,
            
            });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            showToast({
                message: "Please enter a valid email address.",
                status: "error",
                duration: 3000,
            
            });
            return;
        }

        setLoading(true);
        try {
            // -------------------------------------------------------
            // Replace with your real waitlist API endpoint
            // -------------------------------------------------------
            const response = await fetch("https://api.example.com/waitlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: trimmed }),
            });

            if (!response.ok) throw new Error(`${response.status}`);

            showToast({
                message: "We'll notify you the moment TAPP launches.",
                status: "success",
                duration: 5000,
            
            });
            setEmail("");
        } catch {
            showToast({
                message: "We couldn't add you to the waitlist. Please try again later.",
                status: "error",
                duration: 4000,
            
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap');`}</style>

            <Box
                as="section"
                w="full"
                backgroundImage={`url(${waitlistBg})`}
                backgroundSize="cover"
                backgroundPosition="center"
                backgroundRepeat="no-repeat"
                display="flex"
                alignItems="center"
                justifyContent="center"
                px={{ base: 5, md: 10, lg: 16 }}
                py={{ base: 16, md: 24 }}
                fontFamily="'Sora', sans-serif"
                position="relative"
            >
                {/* Logo */}
                <Box position="absolute" top={6} left={8}>
                    <Text
                        fontSize="18px"
                        fontWeight="800"
                        color="white"
                        letterSpacing="0.05em"
                        fontFamily="Azonix, 'Sora', sans-serif"
                    >
                        TAPP
                    </Text>
                </Box>

                {/* Two-column layout */}
                <Flex
                    w="full"
                    maxW="1100px"
                    direction={{ base: "column", lg: "row" }}
                    align="center"
                    justify="space-between"
                    gap={{ base: 12, lg: 16 }}
                >
                    {/* Left */}
                    <Box flex={1} maxW={{ base: "100%", lg: "480px" }}>
                        <EarlyAccessBadge />
                        <Headline />
                        <BodyCopy />
                        <TrustBadges />
                    </Box>

                    {/* Right — card */}
                    <WaitlistCard
                        email={email}
                        setEmail={setEmail}
                        onSubmit={handleSubmit}
                        loading={loading}
                    />
                </Flex>
            </Box>
        </>
    );
}
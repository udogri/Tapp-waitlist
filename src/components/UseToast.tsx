import React, {
    createContext,
    useContext,
    useState,
    useCallback,
    useRef,
    ReactNode,
} from "react";
import { Box, CloseButton, Flex, Icon, Text } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";

/* ─── animation keyframes ─── */
const slideIn = keyframes`
  from { opacity: 0; transform: translateX(40px) }
  to   { opacity: 1; transform: translateX(0) }
`;

const slideOut = keyframes`
  from { opacity: 1; transform: translateX(0) }
  to   { opacity: 0; transform: translateX(40px) }
`;

const progressShrink = keyframes`
  from { width: 100% }
  to   { width: 0% }
`;

/* ─── types ─── */
type ToastStatus = "success" | "error" | "warning" | "info";

interface ToastOptions {
    message: string;
    status?: ToastStatus;
    duration?: number;
}

interface ToastItem extends ToastOptions {
    id: number;
    leaving: boolean;
}

interface AuthToastContextType {
    showToast: (options: ToastOptions) => void;
}

/* ─── style map ─── */
const styleMap: Record<
    ToastStatus,
    { bg: string; border: string; icon: typeof CheckCircle; iconColor: string; progressColor: string }
> = {
    success: {
        bg: "white",
        border: "#00CE9E",
        icon: CheckCircle,
        iconColor: "#00CE9E",
        progressColor: "#00CE9E",
    },
    error: {
        bg: "white",
        border: "#E53E3E",
        icon: XCircle,
        iconColor: "#E53E3E",
        progressColor: "#E53E3E",
    },
    warning: {
        bg: "white",
        border: "#ED8936",
        icon: AlertTriangle,
        iconColor: "#ED8936",
        progressColor: "#ED8936",
    },
    info: {
        bg: "white",
        border: "#3182CE",
        icon: Info,
        iconColor: "#3182CE",
        progressColor: "#3182CE",
    },
};

/* ─── context ─── */
const AuthToastContext = createContext<AuthToastContextType | undefined>(undefined);

/* ─── single toast component ─── */
const ToastCard: React.FC<{
    toast: ToastItem;
    onClose: (id: number) => void;
}> = ({ toast, onClose }) => {
    const { message, status = "info", duration = 5000, id, leaving } = toast;
    const style = styleMap[status];

    return (
        <Box
            animation={`${leaving ? slideOut : slideIn} 0.35s ease forwards`}
            mb={3}
        >
            <Box
                bg={style.bg}
                borderLeft="4px solid"
                borderLeftColor={style.border}
                borderRadius="xl"
                boxShadow="0 8px 30px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0,0,0,0.04)"
                minW={{ base: "300px", sm: "360px" }}
                maxW="420px"
                overflow="hidden"
                position="relative"
            >
                <Flex align="center" gap={3} p={4}>
                    <Flex
                        w={9}
                        h={9}
                        rounded="lg"
                        bg={`${style.iconColor}14`}
                        align="center"
                        justify="center"
                        flexShrink={0}
                    >
                        <Icon as={style.icon as React.ElementType} w={5} h={5} color={style.iconColor} />
                    </Flex>
                    <Text flex="1" fontSize="sm" fontWeight="500" color="gray.700" lineHeight="short">
                        {message}
                    </Text>
                    <CloseButton
                        size="sm"
                        color="gray.400"
                        _hover={{ color: "gray.600" }}
                        onClick={() => onClose(id)}
                    />
                </Flex>

                {/* Progress bar */}
                <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    h="3px"
                    bg={style.progressColor}
                    opacity={0.6}
                    animation={`${progressShrink} ${duration}ms linear forwards`}
                    borderBottomLeftRadius="xl"
                />
            </Box>
        </Box>
    );
};

/* ─── provider ─── */
export const AuthToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const idRef = useRef(0);

    const removeToast = useCallback((id: number) => {
        setToasts((prev) =>
            prev.map((t) => (t.id === id ? { ...t, leaving: true } : t))
        );
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 350);
    }, []);

    const showToast = useCallback(
        (options: ToastOptions) => {
            const id = ++idRef.current;
            const duration = options.duration ?? 5000;
            const newToast: ToastItem = { ...options, id, leaving: false, duration };
            setToasts((prev) => [...prev, newToast]);

            setTimeout(() => {
                removeToast(id);
            }, duration);
        },
        [removeToast]
    );

    return (
        <AuthToastContext.Provider value={{ showToast }}>
            {children}

            {/* Toast container */}
            <Box
                position="fixed"
                top="20px"
                right="20px"
                zIndex={9999}
                pointerEvents="auto"
            >
                {toasts.map((t) => (
                    <ToastCard key={t.id} toast={t} onClose={removeToast} />
                ))}
            </Box>
        </AuthToastContext.Provider>
    );
};

/* ─── hook ─── */
export function useAuthToast(): AuthToastContextType {
    const context = useContext(AuthToastContext);
    if (context === undefined) {
        throw new Error("useAuthToast must be used within an AuthToastProvider");
    }
    return context;
}

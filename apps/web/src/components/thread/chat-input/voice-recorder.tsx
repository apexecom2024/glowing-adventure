import { cn } from '@/lib/utils';
import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { Mic, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';

interface VoiceRecorderProps {
    onTranscription: (text: string) => void;
    disabled?: boolean;
}

const SpeechRecognitionAPI =
    (typeof window !== 'undefined' &&
        (window.SpeechRecognition || (window as any).webkitSpeechRecognition)) ||
    null;

export const VoiceRecorder: React.FC<VoiceRecorderProps> = memo(function VoiceRecorder({
    onTranscription,
    disabled = false,
}) {
    const [state, setState] = useState<'idle' | 'recording' | 'processing'>('idle');
    const recognitionRef = useRef<any>(null);
    const finalTranscriptRef = useRef<string>('');

    const stopRecording = useCallback(() => {
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch { /* already stopped */ }
            recognitionRef.current = null;
        }
        setState(prev => prev === 'recording' ? 'processing' : prev);
    }, []);

    const startRecording = useCallback(() => {
        if (!SpeechRecognitionAPI) {
            console.error('Web Speech API not supported in this browser');
            return;
        }

        finalTranscriptRef.current = '';

        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
            let interim = '';
            let final = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    final += transcript;
                } else {
                    interim += transcript;
                }
            }
            if (final) {
                finalTranscriptRef.current += final;
            }
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setState('idle');
        };

        recognition.onend = () => {
            const text = finalTranscriptRef.current.trim();
            if (text) {
                onTranscription(text);
            }
            setState('idle');
        };

        recognitionRef.current = recognition;
        recognition.start();
        setState('recording');
    }, [onTranscription]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                try { recognitionRef.current.abort(); } catch { /* ignore */ }
            }
        };
    }, []);

    const cancelRecording = useCallback(() => {
        if (recognitionRef.current) {
            try { recognitionRef.current.abort(); } catch { /* ignore */ }
            recognitionRef.current = null;
        }
        finalTranscriptRef.current = '';
        setState('idle');
    }, []);

    const handleClick = () => {
        if (state === 'idle') {
            startRecording();
        } else if (state === 'recording') {
            stopRecording();
        }
    };

    const handleRightClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (state === 'recording') {
            cancelRecording();
        }
    };

    const getButtonClass = () => {
        if (state === 'recording') return 'text-red-500 hover:text-red-600';
        return '';
    };

    const getIcon = () => {
        switch (state) {
            case 'recording':
                return <Square className="h-4 w-4" />;
            default:
                return <Mic className="h-4 w-4" />;
        }
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClick}
                    onContextMenu={handleRightClick}
                    disabled={disabled || !SpeechRecognitionAPI}
                    className={cn('h-8 w-8 p-0 bg-transparent border-none text-muted-foreground hover:text-foreground hover:bg-muted/50 flex items-center justify-center transition-colors', getButtonClass())}
                >
                    {getIcon()}
                </Button>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-xs">
                <p>
                    {!SpeechRecognitionAPI
                        ? 'Speech recognition not supported in this browser'
                        : state === 'recording'
                            ? 'Click to stop'
                            : 'Record voice message'
                    }
                </p>
            </TooltipContent>
        </Tooltip>
    );
}); 
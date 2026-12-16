/**
 * Types for the TryVox v0.1 API surface.
 *
 * Generated from spec/openapi.json by `npm run generate`. Do not edit by hand.
 */

export interface paths {
    "/account/{auth_id}/cdr": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List call records
         * @description Finished calls, newest first.
         */
        get: operations["cdrs.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/cdr/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a call record
         * @description One finished call, including cost and media quality.
         */
        get: operations["cdrs.get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/inventory/numbers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search available numbers
         * @description Finds numbers you can buy. Searching does not reserve a number.
         */
        get: operations["numbers.search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/numbers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List your numbers
         * @description The numbers this account owns.
         */
        get: operations["numbers.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/numbers/{e164}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a number
         * @description One number with its plan, billing dates and assignment.
         */
        get: operations["numbers.get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/numbers/{e164}/application": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Assign a number to an application
         * @description Sends inbound calls on this number to a voice application.
         */
        post: operations["numbers.assignApplication"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/numbers/purchase-from-inventory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Buy a number
         * @description Buys one number from available inventory and charges your wallet.
         */
        post: operations["numbers.buy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/recordings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List recordings
         * @description Recordings on your account.
         */
        get: operations["recordings.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/recordings/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a recording
         * @description Details of one recording.
         */
        get: operations["recordings.get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/{auth_id}/settings/transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get transfer settings
         * @description Returns the account's own transfer settings and the values a transfer actually uses. failover_message is what the caller hears when a transfer reaches nobody; hold_audio_url is what the caller hears while the person hears a smart-transfer summary; accept is how the person takes a smart transfer: press_1 (they press 1) or auto (connected straight after the summary). An empty value falls back to the parent account's (for a sub-account), then the platform default (press_1 for accept). effective shows the result and where it came from: account, parent or default. editable is false when this account can't change them.
         */
        get: operations["transferSettings.get"];
        /**
         * Update transfer settings
         * @description Sets the account-wide failover message, smart-transfer hold audio and how the person takes a smart transfer. Send the fields you want to change; a field you leave out stays as it is. null or an empty string clears a value, so the parent account's or the platform default is used. A failover_message, hold_audio_url or accept sent with a transfer request overrides these for that transfer. Only the account owner or a team admin can change them.
         */
        put: operations["transferSettings.update"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/bindings/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Unbind a number
         * @description Unbind a number.
         */
        delete: operations["aiIntegrations.bindings.delete"];
        options?: never;
        head?: never;
        /**
         * Update a bound number
         * @description Update a bound number.
         */
        patch: operations["aiIntegrations.bindings.update"];
        trace?: never;
    };
    "/ai/calls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List AI calls
         * @description AI call history.
         */
        get: operations["aiCalls.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/calls/{conversation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an AI call
         * @description One AI call.
         */
        get: operations["aiCalls.get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/integrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List integrations
         * @description Connected AI providers. Provider keys are never returned.
         */
        get: operations["aiIntegrations.list"];
        put?: never;
        /**
         * Connect an AI provider
         * @description Connect an AI provider.
         */
        post: operations["aiIntegrations.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/integrations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an integration
         * @description One connected AI provider.
         */
        get: operations["aiIntegrations.get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Update an integration
         * @description Update an integration.
         */
        patch: operations["aiIntegrations.update"];
        trace?: never;
    };
    "/ai/integrations/{id}/bindings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List bound numbers
         * @description List bound numbers.
         */
        get: operations["aiIntegrations.bindings.list"];
        put?: never;
        /**
         * Bind a number to an agent
         * @description Bind a number to an agent.
         */
        post: operations["aiIntegrations.bindings.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/integrations/{id}/calls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start an AI call
         * @description Has your AI agent call a number. Calls to Indian numbers are limited to 10am–9pm IST unless your account has an exemption. Outside that window this request still succeeds, but the call is refused at call setup: the provider's SIP leg gets 403 "Outside permitted calling hours (10:00-21:00 IST)".
         */
        post: operations["aiCalls.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ai/providers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List AI providers
         * @description The voice AI providers you can connect.
         */
        get: operations["aiProviders.list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List calls
         * @description Calls from the last 24 hours. Use call records for older calls.
         */
        get: operations["calls.list"];
        put?: never;
        /**
         * Make a call
         * @description Places an outbound call. It returns as soon as the call is queued, and your answer_url decides what happens when it connects.
         */
        post: operations["calls.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a call
         * @description The current state of one call.
         */
        get: operations["calls.get"];
        put?: never;
        post?: never;
        /**
         * Hang up a call
         * @description Ends a call in progress.
         */
        delete: operations["calls.hangup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}/dtmf": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send DTMF
         * @description Sends keypad tones into a live call.
         */
        post: operations["calls.sendDtmf"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}/play": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Play audio
         * @description Plays audio files into a live call.
         */
        post: operations["calls.play"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}/record": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start recording
         * @description Starts recording a live call.
         */
        post: operations["calls.record.start"];
        /**
         * Stop recording
         * @description Stops a recording in progress.
         */
        delete: operations["calls.record.stop"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}/speak": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Speak text
         * @description Reads text aloud into a live call.
         */
        post: operations["calls.speak"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/accounts/{auth_id}/calls/{call_uuid}/transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Transfer a call
         * @description Moves a live call to other destinations, one at a time or all at once. Without a summary the caller is connected to whoever answers. With a summary it is a smart transfer, which must be turned on for your account first (contact support; it covers your sub-accounts too): the caller hears hold audio, the person who answers hears a short intro, the summary and "Press 1 to take this call", and the caller is connected when they press 1 (or straight after the summary with accept auto; the account's transfer settings set which one applies when accept is left out, press_1 unless changed). After the announcement they have about 10 seconds to press 1; it repeats, and each person gets about a minute before the next destination rings. TryVox prepares the audio first (up to about 6 seconds), then starts ringing and returns. If the audio cannot be prepared, it makes a plain transfer and returns 204. On an inbound AI call the caller is moved; on an outbound AI call, the person TryVox called. The result (accepted, declined or no_answer) arrives in call.ended and the call record. The summary is spoken in your account's Sarvam voice if you have one set up, otherwise in English. The leg to the person is billed as outbound minutes from when they are connected, with or without a summary.
         */
        post: operations["calls.transfer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/applications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List applications
         * @description Your voice applications.
         */
        get: operations["applications.list"];
        put?: never;
        /**
         * Create an application
         * @description Creates a voice application. Nothing changes for live calls until a number is assigned to it.
         */
        post: operations["applications.create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voice/applications/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an application
         * @description One voice application.
         */
        get: operations["applications.get"];
        put?: never;
        post?: never;
        /**
         * Delete an application
         * @description Deleting is refused while numbers are assigned, so remove them first.
         */
        delete: operations["applications.delete"];
        options?: never;
        head?: never;
        /**
         * Update an application
         * @description Changes only the fields you send.
         */
        patch: operations["applications.update"];
        trace?: never;
    };
}
export interface webhooks {
    callEnded: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * call.ended (account subscription)
         * @description Sent to every subscription that includes call.ended, for every call that produces a call record, whatever the outcome. Same body as the hangup_url payload.
         */
        post: operations["webhookEvents.callEnded"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    callStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Call status (ring_url, status_callback_url, hangup_url)
         * @description Sent to the per-call URLs set on calls.create or on the number's application. Event is Ring for ring_url, Status for status_callback_url (once each for ringing, answered and hangup), and Hangup for hangup_url. Respond within 10 seconds. Calls handled by an AI agent integration never call hangup_url: subscribe to call.ended.
         */
        post: operations["webhookEvents.callStatus"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    recordingCompleted: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * recording.completed (account subscription or Start recording callback_url)
         * @description Sent for every saved recording to subscriptions that include recording.completed, and to the callback_url given to calls.record.start. A callback_url request carries the per-call headers instead of the subscription ones.
         */
        post: operations["webhookEvents.recordingCompleted"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        /** @description A number bound to a provider agent. */
        AiBinding: {
            /**
             * Format: date-time
             * @description Created.
             */
            created_at: string;
            /** @description Humans rung before the agent, comma-separated. */
            humans_first_numbers?: string;
            /** @description Seconds each human rings. */
            humans_first_ring_seconds?: number;
            /** @description How humans ring. */
            humans_first_strategy?: string;
            /**
             * Format: uuid
             * @description Binding ID. Use it in /ai/bindings/{id}.
             */
            id: string;
            /** @description Inbound calls go to the agent. */
            inbound_enabled: boolean;
            /**
             * Format: uuid
             * @description Integration ID.
             */
            integration_id: string;
            /** @description Default number for outbound calls. */
            is_preferred_outbound: boolean;
            /** @description Label. */
            label?: string;
            /** @description The provider agent. */
            provider_agent_id: string;
            /** @description SIP URI calls are sent to at the provider. */
            sip_uri: string;
            /** @description The bound number. */
            tryvox_e164: string;
        };
        /** @description Binds one of your numbers to a provider agent, so inbound calls reach the agent and it can call out from the number. This is how a number is assigned to an AI agent; a bound number ignores its voice application. */
        AiBindingCreateRequest: {
            /** @description ISO country of the number. Defaults from the number. */
            country?: string;
            /** @description A label. */
            label?: string;
            /** @description The agent ID at the provider (see aiIntegrations.agents.list). */
            provider_agent_id: string;
            /** @description A number you own. */
            tryvox_e164: string;
        };
        /** @description Every AiBinding object, in one response. This list is not paginated. */
        AiBindingList: {
            data: components["schemas"]["AiBinding"][];
        };
        /** @description A AiBinding in the standard {"data": ...} envelope. */
        AiBindingResponse: {
            data: components["schemas"]["AiBinding"];
        };
        /** @description Changes only the fields sent. */
        AiBindingUpdateRequest: {
            /** @description Comma-separated E.164 numbers to ring before the agent answers. Empty turns it off. Up to 20. */
            humans_first_numbers?: string;
            /**
             * @description Seconds each human rings, 1 to 120. Ring seconds times numbers must be 600 or less.
             * @default 25
             */
            humans_first_ring_seconds?: number;
            /**
             * @description How humans ring.
             * @default sequential
             * @enum {string}
             */
            humans_first_strategy?: "sequential" | "random" | "simultaneous";
            /** @description Send inbound calls to the agent. */
            inbound_enabled?: boolean;
            /** @description Use this number for outbound calls when from is not given. true clears it on the integration's other bindings. */
            is_preferred_outbound?: boolean;
            /** @description Switch to another agent. Not every provider allows this. */
            provider_agent_id?: string;
        };
        /** @description An AI call. Not wrapped in data. */
        AiCall: {
            /** @description Agent used. */
            agent_id?: string;
            /** @description The provider's post-call analysis, in its own shape. */
            analysis?: {
                [key: string]: unknown;
            };
            /** @description Your reference. */
            client_ref?: string;
            /** @description Call ID. Use it with aiCalls.get. */
            conversation_id: string;
            /**
             * @description Call direction. Absent on the create response.
             * @enum {string}
             */
            direction?: "inbound" | "outbound";
            /** @description Seconds. Absent until ended. */
            duration?: number;
            /**
             * Format: date-time
             * @description Ended.
             */
            ended_at?: string;
            /** @description Failure detail. */
            error?: string;
            /** @description Caller. */
            from_number?: string;
            /** @description Why it ended. */
            hangup_cause?: string;
            /** @description Integration ID. */
            integration_id: string;
            /** @description The provider's own call ID. */
            provider_call_id?: string;
            /** @description The provider's recording URL. Provider URLs can expire. */
            recording_url?: string;
            /**
             * Format: date-time
             * @description Started.
             */
            started_at: string;
            /** @description initiated on start; completed or failed once ended; ringing and in_progress may be reported while live. */
            status: string;
            /** @description Called number. */
            to_number: string;
            /** @description Transcript, when the provider sends one. */
            transcript?: string;
        };
        /** @description Has the integration's agent call a number. */
        AiCallCreateRequest: {
            /** @description Use this agent instead of the bound one. */
            agent_id?: string;
            /** @description Your own reference, returned on every read of the call. */
            client_ref?: string;
            /** @description String values passed to the agent for its prompt. */
            dynamic_variables?: {
                [key: string]: string;
            };
            /** @description One of the integration's bound numbers. Defaults to the preferred outbound binding. */
            from?: string;
            /** @description The destination, in E.164. */
            to: string;
        };
        /** @description Wrapped twice: data.data holds the calls and data.next_cursor the next page. Cursor-paged, unlike other lists. */
        AiCallList: {
            /** @description A page of AI calls. */
            data: {
                /** @description Calls, newest first. */
                data: components["schemas"]["AiCallListItem"][];
                /** @description Pass as cursor for the next page. Absent on the last page. */
                next_cursor?: string;
            };
        };
        /** @description One AI call in a list. Note duration_seconds here versus duration on AiCall. */
        AiCallListItem: {
            /** @description Agent. */
            agent_id?: string;
            /** @description The TryVox call UUID, which keys the Cdr, when known. */
            call_uuid?: string;
            /** @description Your reference. */
            client_ref?: string;
            /** @description Call ID. */
            conversation_id: string;
            /**
             * @description Direction.
             * @enum {string}
             */
            direction?: "inbound" | "outbound";
            /** @description Seconds. null until ended. */
            duration_seconds: number | null;
            /**
             * Format: date-time
             * @description Ended.
             */
            ended_at?: string;
            /** @description Failure detail. */
            error?: string;
            /**
             * @description Who caused a failure.
             * @enum {string}
             */
            fault?: "callee" | "customer_agent" | "provider" | "tryvox" | "unknown";
            /** @description Caller. */
            from_number?: string;
            /** @description Why it ended. */
            hangup_cause?: string;
            /** @description An analysis exists. */
            has_analysis: boolean;
            /** @description A transcript exists. */
            has_transcript: boolean;
            /** @description Integration ID. */
            integration_id: string;
            /** @description Integration label. */
            integration_name: string;
            /**
             * @description Plain outcome.
             * @enum {string}
             */
            outcome: "answered" | "no_answer" | "busy" | "failed" | "in_progress";
            /** @description Provider. */
            provider: string;
            /** @description Suggested next step. */
            reason_action?: string;
            /** @description Human label for the outcome. */
            reason_label: string;
            /**
             * Format: date-time
             * @description Started.
             */
            started_at: string;
            /** @description Call status. */
            status: string;
            /** @description Short summary. */
            summary?: string;
            /** @description Called number. */
            to_number?: string;
        };
        /** @description A connected AI provider. The API key is never returned. */
        AiIntegration: {
            /**
             * Format: date-time
             * @description Created.
             */
            created_at: string;
            /**
             * Format: uuid
             * @description Integration ID.
             */
            id: string;
            /**
             * Format: date-time
             * @description Last successful key check.
             */
            last_verified_at?: string;
            /** @description Most new calls per minute. */
            max_calls_per_minute: number;
            /** @description Most simultaneous calls. */
            max_concurrent_calls: number;
            /**
             * Format: int64
             * @description Monthly spend cap in paise. Absent when uncapped.
             */
            monthly_spend_cap_paise?: number;
            /** @description Label. */
            name: string;
            /**
             * @description The provider.
             * @enum {string}
             */
            provider: "vapi" | "elevenlabs" | "retell" | "livekit" | "bolna";
            /** @description Calls are recorded. */
            recording_enabled: boolean;
            /** @description Settings as stored. Treat as sensitive: it can hold provider webhook secrets. */
            settings: {
                [key: string]: unknown;
            };
            /**
             * @description pending when the provider could not be reached to check the key.
             * @enum {string}
             */
            status: "pending" | "active" | "invalid_credentials" | "disabled";
            /** @description Owning tenant ID. */
            tenant_id: string;
            /**
             * Format: date-time
             * @description Last changed.
             */
            updated_at: string;
            /**
             * Format: uri
             * @description Set this as the provider's webhook URL. It carries a secret query parameter, so treat it as a credential.
             */
            webhook_url: string;
        };
        /** @description Connects a voice AI provider. The key is checked with the provider before saving. */
        AiIntegrationCreateRequest: {
            /** @description The provider API key (for LiveKit, the API secret). Write-only: stored encrypted, never returned. */
            api_key: string;
            /** @description A label. */
            name: string;
            /**
             * @description The provider.
             * @enum {string}
             */
            provider: "vapi" | "elevenlabs" | "retell" | "livekit" | "bolna";
            /** @description Provider-specific settings. LiveKit needs livekit_url (wss://…) and livekit_api_key, and takes livekit_destination_country (default IN) and livekit_sip_host. Retell takes retell_inbound_host; ElevenLabs takes workspace_id. */
            settings?: {
                [key: string]: unknown;
            };
        };
        /** @description Every AiIntegration object, in one response. This list is not paginated. */
        AiIntegrationList: {
            data: components["schemas"]["AiIntegration"][];
        };
        /** @description A AiIntegration in the standard {"data": ...} envelope. */
        AiIntegrationResponse: {
            data: components["schemas"]["AiIntegration"];
        };
        /** @description Changes only the fields sent. A new api_key is checked again. */
        AiIntegrationUpdateRequest: {
            /** @description A new provider key. Write-only. */
            api_key?: string;
            /** @description Most new calls per minute. */
            max_calls_per_minute?: number;
            /** @description Most simultaneous calls. */
            max_concurrent_calls?: number;
            /**
             * Format: int64
             * @description Monthly spend cap in paise. 0 or less removes it.
             */
            monthly_spend_cap_paise?: number;
            /** @description A label. */
            name?: string;
            /** @description Record calls through this integration. */
            recording_enabled?: boolean;
            /** @description Provider-specific settings. LiveKit needs livekit_url (wss://…) and livekit_api_key, and takes livekit_destination_country (default IN) and livekit_sip_host. Retell takes retell_inbound_host; ElevenLabs takes workspace_id. */
            settings?: {
                [key: string]: unknown;
            };
            /**
             * @description Set disabled to stop routing calls; active to resume.
             * @enum {string}
             */
            status?: "active" | "disabled";
        };
        /** @description Not wrapped in data. */
        AiProviderList: {
            /** @description Providers you can connect. */
            providers: ("vapi" | "elevenlabs" | "retell" | "livekit" | "bolna")[];
        };
        /** @description A voice application: the URLs that tell TryVox what to do with calls on its numbers. */
        Application: {
            /** @description Owning tenant ID. Note: a tenant UUID, not an Auth ID. */
            account_id: string;
            /** @description HTTP method for answer_url. */
            answer_method?: string;
            /** @description VoxML URL. Absent when not set. */
            answer_url?: string;
            /**
             * Format: date-time
             * @description Created.
             */
            created_at: string;
            /** @description HTTP method for fallback_url. */
            fallback_method?: string;
            /** @description Fallback URL. */
            fallback_url?: string;
            /** @description HTTP method for hangup_url. */
            hangup_method?: string;
            /** @description Hangup URL. */
            hangup_url?: string;
            /** @description Application ID. */
            id: string;
            /** @description Label. */
            name: string;
            /** @description Calls are recorded. */
            recording: boolean;
            /**
             * @description active, or inactive once deleted.
             * @enum {string}
             */
            status: "active" | "inactive";
            /** @description HTTP method for status_callback_url. */
            status_callback_method?: string;
            /** @description Status callback URL. */
            status_callback_url?: string;
            /**
             * Format: date-time
             * @description Last changed.
             */
            updated_at: string;
            /** @description A signing secret is set. The secret itself is never returned. */
            webhook_secret_set: boolean;
        };
        /** @description Creates a voice application. */
        ApplicationCreateRequest: {
            /**
             * @description HTTP method for answer_url. Anything but GET is sent as POST.
             * @default POST
             * @enum {string}
             */
            answer_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Fetched when a call needs instructions. Must return VoxML.
             */
            answer_url?: string;
            /**
             * @description HTTP method for fallback_url.
             * @default POST
             * @enum {string}
             */
            fallback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Used if answer_url fails or times out.
             */
            fallback_url?: string;
            /**
             * @description HTTP method for hangup_url.
             * @default POST
             * @enum {string}
             */
            hangup_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called once when the call ends, with the CallStatusWebhook Hangup payload.
             */
            hangup_url?: string;
            /** @description A label for the application. */
            name: string;
            /** @description Record calls on this application. Defaults to true on create. Recording is charged. */
            recording?: boolean;
            /**
             * @description HTTP method for status_callback_url.
             * @default POST
             * @enum {string}
             */
            status_callback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called on ringing, answered and hangup, with the CallStatusWebhook Status payload.
             */
            status_callback_url?: string;
            /** @description Signs every callback for calls on this application. Write-only: reads return webhook_secret_set instead. */
            webhook_secret?: string;
        };
        /** @description A page of Application objects. Pagination is in meta, never at the top level; total_pages is not sent, so derive it from total and per_page. */
        ApplicationList: {
            data: components["schemas"]["Application"][];
            meta: components["schemas"]["PaginationMeta"];
        };
        /** @description A Application in the standard {"data": ...} envelope. */
        ApplicationResponse: {
            data: components["schemas"]["Application"];
        };
        /** @description Changes only the fields sent. */
        ApplicationUpdateRequest: {
            /**
             * @description HTTP method for answer_url. Anything but GET is sent as POST.
             * @default POST
             * @enum {string}
             */
            answer_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Fetched when a call needs instructions. Must return VoxML.
             */
            answer_url?: string;
            /**
             * @description HTTP method for fallback_url.
             * @default POST
             * @enum {string}
             */
            fallback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Used if answer_url fails or times out.
             */
            fallback_url?: string;
            /**
             * @description HTTP method for hangup_url.
             * @default POST
             * @enum {string}
             */
            hangup_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called once when the call ends, with the CallStatusWebhook Hangup payload.
             */
            hangup_url?: string;
            /** @description A label for the application. */
            name?: string;
            /** @description Record calls on this application. Defaults to true on create. Recording is charged. */
            recording?: boolean;
            /**
             * @description HTTP method for status_callback_url.
             * @default POST
             * @enum {string}
             */
            status_callback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called on ringing, answered and hangup, with the CallStatusWebhook Status payload.
             */
            status_callback_url?: string;
            /** @description Signs every callback for calls on this application. Write-only: reads return webhook_secret_set instead. */
            webhook_secret?: string;
        };
        /** @description A call placed or received in the last 24 hours. Older calls are in call records (Cdr). */
        Call: {
            /** @description Your account's Auth ID. */
            account_id: string;
            /**
             * Format: date-time
             * @description When it was answered. Absent until then.
             */
            answer_time?: string;
            /** @description The Auth ID the call was made under. */
            auth_id: string;
            /** @description Billed seconds from answer to end. 0 while live. */
            billsec: number;
            /**
             * @description Call direction.
             * @enum {string}
             */
            direction: "inbound" | "outbound";
            /** @description Seconds from start to end. 0 while live. */
            duration: number;
            /**
             * Format: date-time
             * @description When it ended. Absent until then.
             */
            end_time?: string;
            /** @description Caller. */
            from: string;
            /** @description Raw hangup cause once ended, such as NORMAL_CLEARING, USER_BUSY, NO_ANSWER or CALL_REJECTED. Absent while live. */
            hangup_cause?: string;
            /**
             * Format: uuid
             * @description The call ID. Use it as call_uuid in every call action, and as the Cdr uuid.
             */
            request_uuid: string;
            /**
             * Format: date-time
             * @description When the call was created.
             */
            start_time: string;
            /**
             * @description Live call state. hangup is final; busy, cancelled and failed are final outcomes for calls that never connected.
             * @enum {string}
             */
            status: "queued" | "ringing" | "early-media" | "answered" | "hangup" | "cancelled" | "busy" | "failed";
            /** @description Destination. */
            to: string;
        };
        /** @description Places one outbound call. */
        CallCreateRequest: {
            /**
             * @description HTTP method for answer_url.
             * @default POST
             * @enum {string}
             */
            answer_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Fetched when the call connects. Must return VoxML.
             */
            answer_url: string;
            /** @description Display name, where the carrier supports it. */
            caller_name?: string;
            /**
             * @description HTTP method for fallback_url.
             * @default POST
             * @enum {string}
             */
            fallback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Used if answer_url fails or times out.
             */
            fallback_url?: string;
            /** @description A TryVox number you own, in E.164. */
            from: string;
            /**
             * @description HTTP method for hangup_url.
             * @default POST
             * @enum {string}
             */
            hangup_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called once when the call ends, with the CallStatusWebhook Hangup payload.
             */
            hangup_url?: string;
            /** @description Answering-machine detection mode. Accepted but not acted on today. */
            machine_detection?: string;
            /**
             * @description HTTP method for ring_url.
             * @default POST
             * @enum {string}
             */
            ring_method?: "GET" | "POST";
            /**
             * @description Seconds to ring before giving up.
             * @default 60
             */
            ring_timeout?: number;
            /**
             * Format: uri
             * @description Called once when the destination starts ringing, with the CallStatusWebhook Ring payload.
             */
            ring_url?: string;
            /**
             * @description HTTP method for status_callback_url.
             * @default POST
             * @enum {string}
             */
            status_callback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called on ringing, answered and hangup, with the CallStatusWebhook Status payload.
             */
            status_callback_url?: string;
            /**
             * @description Maximum call length in seconds.
             * @default 14400
             */
            time_limit?: number;
            /** @description The destination: an E.164 number, or a SIP URI where your account allows it. */
            to: string;
            /** @description Signs this call's callbacks (see the webhooks section). Write-only: never returned. */
            webhook_secret?: string;
        };
        /** @description Body of a call.ended subscription delivery: the same PascalCase shape as the hangup_url payload, sent for every call that produces a call record, including AI-agent and trunk calls. Event is "Hangup", not "call.ended": the event type is in the X-TryVox-Event header. */
        CallEndedEvent: {
            /** @description The account's Auth ID. Note the lower-case d. */
            AccountId: string;
            /** @description Billed seconds. */
            Billsec: number;
            /** @description Call UUID (the request_uuid). */
            CallUUID: string;
            /** @description Call charge, when computed. */
            Cost?: number;
            /** @description ISO 4217. */
            Currency?: string;
            /**
             * @description Call direction.
             * @enum {string}
             */
            Direction: "inbound" | "outbound";
            /** @description Seconds from start to end. */
            Duration: number;
            /**
             * Format: date-time
             * @description Call end.
             */
            EndTime?: string;
            /**
             * @description Always Hangup.
             * @constant
             */
            Event: "Hangup";
            /** @description Caller. */
            From: string;
            /** @description Mean opinion score, when measured. */
            MOS?: number;
            /** @description Raw hangup cause, such as NORMAL_CLEARING or USER_BUSY. */
            Reason?: string;
            /** @description Recording charge, when charged. */
            RecordingCost?: number;
            /** @description Declared but not populated today. Use recording.completed. */
            RecordingURL?: string;
            /** @description Same as CallUUID. Stable across retries: use it to de-duplicate. */
            RequestID: string;
            /** @description Seconds ringing. */
            RingTime?: number;
            /** @description SIP Call-ID. */
            SIPCallID?: string;
            /** @description Source IP of the call. */
            SourceIP?: string;
            /**
             * Format: date-time
             * @description Call start.
             */
            StartTime?: string;
            /**
             * @description Call outcome.
             * @enum {string}
             */
            Status: "completed" | "busy" | "no-answer" | "cancelled" | "failed";
            /**
             * Format: date-time
             * @description When the event happened.
             */
            Timestamp: string;
            /** @description Called number. */
            To: string;
            /** @description The transfer_id from calls.transfer. */
            TransferID?: string;
            /** @description Destination that accepted. */
            TransferredTo?: string;
            /**
             * @description Smart transfer result. Only when a transfer ran.
             * @enum {string}
             */
            TransferStatus?: "accepted" | "declined" | "no_answer" | "failed";
        };
        /** @description Every Call object, in one response. This list is not paginated. */
        CallList: {
            data: components["schemas"]["Call"][];
        };
        /** @description A Call in the standard {"data": ...} envelope. */
        CallResponse: {
            data: components["schemas"]["Call"];
        };
        /** @description Body of requests to ring_url (Event Ring), status_callback_url (Event Status) and hangup_url (Event Hangup). Field names are PascalCase, unlike the REST API. */
        CallStatusWebhook: {
            /** @description The account's Auth ID. Note the lower-case d. */
            AccountId: string;
            /** @description Trunk admission result. */
            Allowed?: boolean;
            /** @description Billed seconds. */
            Billsec?: number;
            /** @description The dialled leg, once joined. */
            BridgeUUID?: string;
            /** @description Call UUID (the request_uuid). */
            CallUUID: string;
            /** @description Call charge, when computed. */
            Cost?: number;
            /** @description ISO 4217. */
            Currency?: string;
            /** @description Caller ID presented by the Dial. */
            DialCallerID?: string;
            /** @description The numbers a multi-destination Dial tried. */
            DialedNumbers?: string[];
            /** @description The single number a Dial connected onward to. */
            DialedTo?: string;
            /**
             * @description Why a Dial was refused before ringing.
             * @enum {string}
             */
            DialFailureReason?: "caller_id_not_owned" | "no_owned_caller_id" | "caller_id_unverified";
            /**
             * @description Whether a Dial joined the legs.
             * @enum {string}
             */
            DialStatus?: "connected" | "not-connected" | "failed";
            /**
             * @description Call direction.
             * @enum {string}
             */
            Direction: "inbound" | "outbound";
            /** @description SIP domain, on trunk calls. */
            Domain?: string;
            /** @description Seconds from start to end. */
            Duration?: number;
            /**
             * Format: date-time
             * @description Call end.
             */
            EndTime?: string;
            /**
             * @description Ring, Status or Hangup. DialAction goes to a Dial action_url.
             * @enum {string}
             */
            Event: "Ring" | "Status" | "Hangup" | "DialAction";
            /** @description Caller. */
            From: string;
            /** @description Jitter in milliseconds. */
            Jitter?: number;
            /** @description Mean opinion score, when measured. */
            MOS?: number;
            /** @description Packet loss percentage. */
            PacketLoss?: number;
            /** @description Raw hangup cause, such as NORMAL_CLEARING or USER_BUSY. */
            Reason?: string;
            /** @description Recording charge, when charged. */
            RecordingCost?: number;
            /** @description Same as CallUUID. Stable across retries: use it to de-duplicate. */
            RequestID?: string;
            /** @description Seconds ringing. */
            RingTime?: number;
            /** @description SIP Call-ID. */
            SIPCallID?: string;
            /** @description Source IP of the call. */
            SourceIP?: string;
            /**
             * Format: date-time
             * @description Call start.
             */
            StartTime?: string;
            /**
             * @description For Ring: ringing. For Status: ringing, answered or hangup. For Hangup and DialAction: the outcome, completed, busy, no-answer, cancelled or failed.
             * @enum {string}
             */
            Status: "ringing" | "answered" | "hangup" | "completed" | "busy" | "no-answer" | "cancelled" | "failed";
            /**
             * Format: date-time
             * @description When the event happened.
             */
            Timestamp: string;
            /** @description Called number. */
            To: string;
            /** @description The transfer_id from calls.transfer. */
            TransferID?: string;
            /** @description Destination that accepted. */
            TransferredTo?: string;
            /**
             * @description Smart transfer result. Only when a transfer ran.
             * @enum {string}
             */
            TransferStatus?: "accepted" | "declined" | "no_answer" | "failed";
            /** @description Trunk, on trunk calls. */
            TrunkID?: string;
        };
        /** @description A finished call, as listed. Recording, transcript, media and transfer fields appear only in CdrDetail. */
        Cdr: {
            /** @description Owning account's Auth ID. */
            account_id?: string;
            /** @description Handled by an AI agent integration. */
            ai_agent?: boolean;
            /** @description The AI agent never joined. */
            ai_agent_join_failed?: boolean;
            /**
             * Format: date-time
             * @description Answer. Absent when never answered.
             */
            answer_time?: string;
            /** @description Billed seconds. */
            billsec: number;
            /** @description Direction as the media server recorded it, normally inbound or outbound. Not validated, so treat other values as unknown. */
            call_direction?: string;
            /** @description Caller name. */
            caller_id_name?: string;
            /** @description Caller. */
            caller_id_number?: string;
            /** @description Negotiated codec. */
            codec?: string;
            /** @description Call charge. In the detail it includes transfer legs; in the list it is the call's own cost. */
            cost?: number;
            /**
             * Format: date-time
             * @description When the record was written.
             */
            created_at: string;
            /** @description ISO 4217, such as INR. */
            currency?: string;
            /** @description Your endpoint on a trunk or SIP call. */
            customer_endpoint?: string;
            /** @description Called number. */
            destination_number?: string;
            /** @description Normalised direction: outbound, or the lower-cased call_direction. */
            direction?: string;
            /** @description Seconds from start to end. */
            duration: number;
            /**
             * Format: date-time
             * @description Call end.
             */
            end_time?: string;
            /** @description SIP failure code, when the call failed. */
            failure_code?: string;
            /** @description Failure reason, when the call failed. */
            failure_reason?: string;
            /** @description Raw hangup cause, such as NORMAL_CLEARING, USER_BUSY or NO_ANSWER. */
            hangup_cause?: string;
            /** @description Which side hung up, as the media server reports it. */
            hangup_disposition?: string;
            /** @description Jitter in milliseconds. */
            jitter?: number;
            /** @description Mean opinion score, 1 to 5. */
            mos?: number;
            /**
             * @description Plain outcome of the call.
             * @enum {string}
             */
            outcome: "connected" | "cancelled" | "no_answer" | "busy" | "rejected" | "unreachable" | "failed";
            /** @description Suggested next step, when there is one. */
            outcome_action?: string;
            /** @description Whether the call was billable. */
            outcome_billable: boolean;
            /** @description One-sentence explanation. */
            outcome_detail: string;
            /**
             * @description Who caused a failure.
             * @enum {string}
             */
            outcome_fault?: "caller" | "callee" | "carrier" | "platform";
            /** @description Short human label for outcome. */
            outcome_label: string;
            /** @description Packet loss percentage. */
            packet_loss?: number;
            /** @description Recording charge. */
            recording_cost?: number;
            /** @description Seconds ringing. */
            ring_time: number;
            /** @description SIP Call-ID. */
            sip_call_id?: string;
            /**
             * Format: date-time
             * @description Call start.
             */
            start_time?: string;
            /** @description Transcription charge. */
            transcription_cost?: number;
            /** @description Call UUID. For an API call this is the request_uuid. */
            uuid: string;
        };
        /** @description cdrs.get wraps the record one level deeper than other gets: data.cdr, not data. */
        CdrDetail: {
            cdr: components["schemas"]["CdrDetailRecord"];
            /** @description Media streams on the call. Empty when none. */
            stream_cdrs: components["schemas"]["StreamCdr"][];
        };
        /** @description One call record with recording, transcript, media and transfer details. */
        CdrDetailRecord: components["schemas"]["Cdr"] & {
            media?: components["schemas"]["CdrMedia"];
            /** @description The call's recording, if any. */
            recording_id?: string;
            /** @description Relative path to the audio: /v1/account/{auth_id}/recordings/{id}/stream. Prefix the API host, not the /v1 server URL. */
            recording_url?: string;
            /** @description Transcription state. */
            transcript_status?: string;
            /** @description Transcript, when transcription ran. */
            transcript_text?: string;
            transfer?: components["schemas"]["CdrTransfer"];
            /** @description Same as transfer.transfer_id. */
            transfer_id?: string;
            /**
             * @description Smart transfer result. Same as transfer.status.
             * @enum {string}
             */
            transfer_status?: "accepted" | "declined" | "no_answer" | "failed";
            /** @description Same as transfer.transferred_to. */
            transferred_to?: string;
        };
        /** @description A CdrDetail in the standard {"data": ...} envelope. */
        CdrDetailResponse: {
            data: components["schemas"]["CdrDetail"];
        };
        /** @description A page of Cdr objects. Pagination is in meta, never at the top level; total_pages is not sent, so derive it from total and per_page. */
        CdrList: {
            data: components["schemas"]["Cdr"][];
            meta: components["schemas"]["PaginationMeta"];
        };
        /** @description RTP counters and a verdict on whether audio flowed both ways. */
        CdrMedia: {
            /** @description What the verdict means. */
            explanation?: string;
            /** @description Bytes received. */
            in_bytes?: number;
            /** @description Packets received. */
            in_packets?: number;
            /** @description Bytes sent. */
            out_bytes?: number;
            /** @description Packets sent. */
            out_packets?: number;
            /**
             * @description The direction with no audio, if any.
             * @enum {string}
             */
            silent?: "inbound" | "outbound";
            /** @description Length of a stale-audio burst. */
            stale_burst_seconds?: number;
            /**
             * @description Audio verdict.
             * @enum {string}
             */
            verdict?: "no_media" | "one_way_inbound" | "one_way_outbound" | "stale_burst" | "inbound_mostly_missing" | "outbound_mostly_missing" | "flowing" | "uncertain" | "not_answered";
        };
        /** @description A smart transfer that ran on the call. */
        CdrTransfer: {
            /** @description Charge for the transfer leg. */
            cost?: number;
            /** @description Seconds the person was connected. */
            leg_seconds: number;
            /**
             * @description Result.
             * @enum {string}
             */
            status?: "accepted" | "declined" | "no_answer" | "failed";
            /**
             * Format: uuid
             * @description The transfer_id returned by calls.transfer.
             */
            transfer_id?: string;
            /** @description Destination that accepted. */
            transferred_to?: string;
        };
        /** @description Sends keypad tones into a live call. */
        DtmfRequest: {
            /** @description Digits: 0-9, *, #, A-D. */
            digits: string;
            /** @description Tone length per digit, in milliseconds. Omit for the default. */
            duration?: number;
            /**
             * @description Which leg receives them.
             * @default aleg
             * @enum {string}
             */
            leg?: "aleg" | "bleg";
        };
        /** @description Every error response. Branch on error.code, not on the message. */
        Error: {
            /** @description What went wrong. */
            error: {
                /** @description Stable machine-readable code, such as VALIDATION_FAILED, NOT_FOUND, INSUFFICIENT_BALANCE, KYC_REQUIRED, RATE_LIMITED or API_KEY_SCOPE_REQUIRED. */
                code: string;
                /** @description Field-level validation errors, when there are any. */
                details?: {
                    /** @description The field name. */
                    field: string;
                    /** @description Why it was refused. */
                    reason: string;
                }[];
                /** @description Human-readable explanation. May change; do not parse it. */
                message: string;
                /** @description Quote this to support. Also returned in the X-Request-ID header. */
                request_id?: string;
            };
        };
        /** @description Search results are paged without a total: keep requesting the next page while has_more is true. */
        InventoryMeta: {
            /** @description Another page exists. */
            has_more: boolean;
            /** @description This page, starting at 1. */
            page: number;
            /** @description Page size used. */
            per_page: number;
        };
        /** @description A phone number. Search results (inventory) use the same shape without ownership fields. provider and provider_ref are never returned to customers. */
        Number: {
            /** @description Aadhaar verification is needed before release. */
            aadhaar_verification_required: boolean;
            /** @description Aadhaar verification is done. */
            aadhaar_verified: boolean;
            /** @description The owning account's Auth ID. Absent on search results. */
            account_id?: string;
            /** @description The voice application inbound calls go to, when assigned. */
            application_id?: string;
            /**
             * Format: date-time
             * @description Bundle paid-through date.
             */
            bundle_paid_until?: string;
            /**
             * Format: date-time
             * @description When a bundle release was requested. Always present; null when none.
             */
            bundle_release_pending_at: string | null;
            /**
             * Format: uuid
             * @description The unlimited bundle the number belongs to.
             */
            bundle_subscription_id?: string;
            /** @description Telecom circle, such as Karnataka. */
            circle?: string;
            /** @description City. */
            city?: string;
            /**
             * Format: date-time
             * @description End of the release cooldown, while pending_release.
             */
            cooldown_ends_at?: string;
            /** @description ISO 3166-1 alpha-2 country code, such as IN. */
            country: string;
            /**
             * Format: date-time
             * @description Created.
             */
            created_at: string;
            /** @description ISO 4217, such as INR. */
            currency: string;
            /** @description Present only with a contracted rate. */
            did_configuration_fee?: number;
            /** @description The number in E.164. Use it as {e164} in number paths. */
            e164: string;
            /**
             * Format: date-time
             * @description End of the unpaid-renewal grace period.
             */
            grace_period_ends_at?: string;
            /**
             * Format: uuid
             * @description Number ID.
             */
            id: string;
            /** @description Blocked by TryVox. */
            is_blocked: boolean;
            /** @description A free trial number. */
            is_trial_number: boolean;
            /**
             * Format: date-time
             * @description Last rental charge.
             */
            last_billing_date?: string;
            /** @description Months before it can be released without a fee. */
            minimum_commitment_months: number;
            /** @description Monthly rental actually charged (a contracted rate when one applies). */
            monthly_fee: number;
            /**
             * Format: date-time
             * @description Next rental charge.
             */
            next_billing_date?: string;
            /** @description Same value as type. */
            number_type?: string;
            /**
             * @description Billing plan. UNLIMITED_BUNDLE is set by a bundle, never sent on purchase.
             * @enum {string}
             */
            plan_code: "PAY_AS_YOU_GO" | "UNLIMITED_CALLING" | "UNLIMITED_BUNDLE";
            /**
             * @description Present only when a contracted rate replaces the list price.
             * @enum {string}
             */
            pricing_source?: "PARTNER_COMMERCIAL" | "DID_CONFIGURATION";
            /**
             * Format: date-time
             * @description When it was bought.
             */
            purchased_at?: string;
            /**
             * Format: date-time
             * @description End of quarantine.
             */
            quarantine_ends_at?: string;
            /** @description Region. Legacy field; may be empty. */
            region: string;
            /**
             * Format: date-time
             * @description When it was released.
             */
            released_at?: string;
            /** @description Number series. */
            series?: string;
            /** @description One-time setup fee. */
            setup_fee: number;
            /**
             * @description Lifecycle state. Only active numbers take calls or assignments.
             * @enum {string}
             */
            status: "active" | "pending_purchase" | "pending_release" | "released" | "blocked" | "quarantined" | "grace_period" | "pending_verification";
            /** @description STD (area) code. */
            std_code?: string;
            /** @description The assigned sub-account. Only with include_sub_accounts=true. */
            sub_account?: {
                /** @description Sub-account Auth ID. */
                auth_id: string;
                /** @description Whether the number is delegated to the sub-account. */
                delegated: boolean;
                /** @description Sub-account ID. */
                id: string;
                /** @description Sub-account name. */
                name?: string;
                /** @description Sub-account status. */
                status?: string;
            };
            /** @description The sub-account the number is assigned to, when any. */
            sub_account_id?: string;
            /**
             * @deprecated
             * @description Deprecated. Always 0.
             */
            tax_percent: number;
            /**
             * Format: uuid
             * @description The SIP trunk inbound calls go to, when assigned.
             */
            trunk_group_id?: string;
            /** @description Usually fixed_line, mobile, toll_free, shared_cost or unknown. Set from what the carrier reports, so it can be empty or another value. */
            type?: string;
            /**
             * Format: date-time
             * @description Last changed.
             */
            updated_at: string;
            /** @description A WhatsApp channel on the number is still being released. */
            whatsapp_release_pending: boolean;
        };
        /** @description Sends inbound calls on a number to a voice application. A number already on an application is refused with 409 ALREADY_ASSIGNED; unassign it first. A number bound to an AI agent keeps going to the agent. */
        NumberAssignApplicationRequest: {
            /** @description The application ID. */
            application_id: string;
        };
        /** @description Buys one number from inventory. */
        NumberBuyRequest: {
            /** @description A number from numbers.search. */
            e164: string;
            /**
             * @description Plan to buy on.
             * @default PAY_AS_YOU_GO
             * @enum {string}
             */
            plan_code?: "PAY_AS_YOU_GO" | "UNLIMITED_CALLING";
        };
        /** @description A page of Number objects. Pagination is in meta, never at the top level; total_pages is not sent, so derive it from total and per_page. */
        NumberList: {
            data: components["schemas"]["Number"][];
            meta: components["schemas"]["PaginationMeta"];
        };
        /** @description A Number in the standard {"data": ...} envelope. */
        NumberResponse: {
            data: components["schemas"]["Number"];
        };
        /** @description A page of numbers you can buy. Unlike other lists, meta has has_more and no total. */
        NumberSearchResult: {
            data: components["schemas"]["Number"][];
            meta: components["schemas"]["InventoryMeta"];
        };
        /** @description Page-numbered list metadata. total_pages is never sent: it is ceil(total / per_page). */
        PaginationMeta: {
            /** @description This page, starting at 1. */
            page: number;
            /** @description Page size actually used (at most 100). */
            per_page: number;
            /** @description Rows across all pages. */
            total: number;
        };
        /** @description Plays audio into a live call. */
        PlayRequest: {
            /**
             * @description Who hears it.
             * @default aleg
             * @enum {string}
             */
            legs?: "aleg" | "bleg" | "both";
            /** @description Maximum seconds to play. */
            length?: number;
            /**
             * @description Loop the list.
             * @default false
             */
            loop?: boolean;
            /**
             * @description Mix with the call audio instead of replacing it.
             * @default false
             */
            mix?: boolean;
            /** @description Played in order. */
            urls: string[];
        };
        /** @description A call recording. There is no URL field: download it from /account/{auth_id}/recordings/{id}/stream. */
        Recording: {
            /** @description Owning account's Auth ID. */
            account_id: string;
            /** @description The call recorded. */
            call_uuid: string;
            /**
             * @description mono, or stereo with one party per channel.
             * @enum {string}
             */
            channel: "mono" | "stereo";
            /** @description MIME type, audio/mpeg or audio/wav. */
            content_type: string;
            /**
             * Format: date-time
             * @description Created.
             */
            created_at: string;
            /** @description Seconds. */
            duration: number;
            /** @description Milliseconds. */
            duration_ms: number;
            /** @description File name. */
            file_name: string;
            /** @description Bytes. */
            file_size: number;
            /** @description Caller. */
            from_number?: string;
            /**
             * Format: uuid
             * @description Recording ID.
             */
            id: string;
            /**
             * @description What made it. Whole-call recordings are trunk; Start recording is api; VoxML Record is voxml.
             * @enum {string}
             */
            recording_type: "trunk" | "conference" | "mpc" | "api" | "voxml";
            /**
             * @description available, pending while processing, or deleted.
             * @enum {string}
             */
            status: "available" | "pending" | "deleted";
            /** @description Called number. */
            to_number?: string;
            /**
             * Format: date-time
             * @description Last changed.
             */
            updated_at: string;
        };
        /** @description Body of a recording.completed subscription delivery, and of a Start recording callback_url request. snake_case, unlike the call payloads. */
        RecordingCompletedEvent: {
            /** @description The account's Auth ID. */
            account_id: string;
            /** @description The call recorded. */
            call_uuid: string;
            /** @description MIME type. */
            content_type: string;
            /**
             * Format: date-time
             * @description Saved.
             */
            created_at: string;
            /** @description Milliseconds. */
            duration_ms: number;
            /**
             * @description Always recording.completed.
             * @constant
             */
            event: "recording.completed";
            /**
             * Format: int64
             * @description Bytes.
             */
            file_size: number;
            /** @description File format, such as wav or mp3. */
            format: string;
            /** @description Caller. */
            from: string;
            /**
             * Format: uuid
             * @description Recording ID.
             */
            recording_id: string;
            /**
             * @description auto (whole-call recording), api (Start recording) or voxml (VoxML Record).
             * @enum {string}
             */
            source: "auto" | "api" | "voxml";
            /**
             * Format: uri
             * @description Absolute URL to download the audio with your API credentials.
             */
            stream_url: string;
            /** @description Called number. */
            to: string;
        };
        /** @description A page of Recording objects. Pagination is in meta, never at the top level; total_pages is not sent, so derive it from total and per_page. */
        RecordingList: {
            data: components["schemas"]["Recording"][];
            meta: components["schemas"]["PaginationMeta"];
        };
        /** @description A Recording in the standard {"data": ...} envelope. */
        RecordingResponse: {
            data: components["schemas"]["Recording"];
        };
        /** @description Starts recording a live call. */
        RecordStartRequest: {
            /**
             * @description HTTP method for callback_url.
             * @default POST
             * @enum {string}
             */
            callback_method?: "GET" | "POST";
            /**
             * Format: uri
             * @description Called with the RecordingCompleted payload when the recording is saved.
             */
            callback_url?: string;
            /**
             * @description Audio format.
             * @default mp3
             * @enum {string}
             */
            file_format?: "mp3" | "wav";
            /** @description Maximum recording length in seconds. */
            time_limit?: number;
            /** @description Transcription to run on the recording, if any. */
            transcription_type?: string;
            /**
             * Format: uri
             * @description Where to send the transcription.
             */
            transcription_url?: string;
        };
        /** @description Reads text aloud into a live call. */
        SpeakRequest: {
            /**
             * @description Language tag, such as en-IN.
             * @default en-US
             */
            language?: string;
            /**
             * @description Who hears it.
             * @default aleg
             * @enum {string}
             */
            legs?: "aleg" | "bleg" | "both";
            /**
             * @description Repeat the audio.
             * @default false
             */
            loop?: boolean;
            /**
             * @description Mix with the call audio instead of replacing it.
             * @default false
             */
            mix?: boolean;
            /** @description Text to read. Up to 3000 characters. */
            text: string;
            /** @description Voice ID. */
            voice?: string;
        };
        /** @description A media stream (VoxML Stream) that ran on the call. */
        StreamCdr: {
            /** @description Which audio was streamed. */
            audio_track?: string;
            /** @description Auth ID. */
            auth_id: string;
            /** @description Two-way stream. */
            bidirectional: boolean;
            /** @description Billed seconds. */
            bill_duration: number;
            /** @description Charge. */
            billed_amount: number;
            /** @description Call UUID. */
            call_uuid: string;
            /**
             * Format: date-time
             * @description Written.
             */
            created_at: string;
            /** @description ISO 4217. */
            currency?: string;
            /**
             * Format: date-time
             * @description Stream end.
             */
            end_time?: string;
            /** @description Billed seconds, rounded up to the unit. */
            rounded_bill_duration: number;
            /** @description The WebSocket URL streamed to. */
            service_url?: string;
            /**
             * Format: date-time
             * @description Stream start.
             */
            start_time?: string;
            /** @description Stream ID. */
            stream_id: string;
            /** @description Rate per unit. */
            stream_rate: number;
            /** @description Why the stream ended. */
            stream_termination_reason?: string;
            /** @description Billing unit in seconds. */
            stream_unit: number;
            /** @description Sub-account, 0 for none. */
            sub_account_id: number;
        };
        /** @description Returned only when a smart transfer started. A plain transfer answers 204 with no body. */
        Transfer: {
            /**
             * Format: uuid
             * @description Identifies the smart transfer. Echoed as TransferID in the hangup webhook and transfer.id in the call record.
             */
            transfer_id: string;
        };
        /** @description Moves a live call. With summary it is a smart transfer. */
        TransferRequest: {
            /**
             * @description With a summary: press_1 waits for the person to press 1; auto connects right after the summary. Defaults to the account's transfer settings.
             * @enum {string}
             */
            accept?: "press_1" | "auto";
            /**
             * Format: uri
             * @description Legacy single-destination form: VoxML URL for the A leg. destinations wins when both are sent.
             */
            aleg_url?: string;
            /**
             * Format: uri
             * @description Legacy single-destination form: VoxML URL for the B leg.
             */
            bleg_url?: string;
            /** @description Where to send the call, up to 20, no duplicates. */
            destinations?: string[];
            /** @description What the caller hears if nobody takes the call. Up to 300 characters. */
            failover_message?: string;
            /**
             * Format: uri
             * @description With a summary: an https MP3 or WAV, up to 5 MB, looped for the caller.
             */
            hold_audio_url?: string;
            /**
             * @description Legacy single-destination form: which leg to move.
             * @enum {string}
             */
            legs?: "aleg" | "bleg" | "both";
            /**
             * @description How destinations ring.
             * @default sequential
             * @enum {string}
             */
            strategy?: "sequential" | "simultaneous";
            /** @description Makes this a smart transfer, read to the person who answers. Up to 600 characters. */
            summary?: string;
            /** @description How long each destination rings. */
            timeout_secs?: number;
        };
        /** @description A Transfer in the standard {"data": ...} envelope. */
        TransferResponse: {
            data: components["schemas"]["Transfer"];
        };
        /** @description The account's own transfer settings (null when not set) and the values a transfer uses. */
        TransferSettings: {
            /**
             * @description Own accept mode.
             * @enum {string|null}
             */
            accept: "press_1" | "auto" | null;
            /** @description false when this account can't change them. */
            editable: boolean;
            /** @description What a transfer actually uses. */
            effective: {
                /**
                 * @description Accept mode in use.
                 * @enum {string}
                 */
                accept: "press_1" | "auto";
                /**
                 * @description Where the effective accept mode came from.
                 * @enum {string}
                 */
                accept_source: "account" | "parent" | "default";
                /** @description Failover message in use. */
                failover_message: string;
                /**
                 * @description Where the effective failover message came from.
                 * @enum {string}
                 */
                failover_source: "account" | "parent" | "default";
                /** @description Hold audio in use. null means the standard hold tone. */
                hold_audio_url: string | null;
                /**
                 * @description Where the effective hold audio came from.
                 * @enum {string}
                 */
                hold_source: "account" | "parent" | "default";
            };
            /** @description Own failover message. */
            failover_message: string | null;
            /** @description Own hold audio URL. */
            hold_audio_url: string | null;
        };
        /** @description A TransferSettings in the standard {"data": ...} envelope. */
        TransferSettingsResponse: {
            data: components["schemas"]["TransferSettings"];
        };
        /** @description Send at least one field. A field left out is unchanged; null or "" clears it. */
        TransferSettingsUpdateRequest: {
            /**
             * @description How the person takes a smart transfer.
             * @enum {string|null}
             */
            accept?: "press_1" | "auto" | "" | null;
            /** @description Spoken when a transfer reaches nobody. Up to 300 characters. */
            failover_message?: string | null;
            /** @description An https MP3 or WAV, up to 5 MB, looped during a smart transfer. Port 443 only. */
            hold_audio_url?: string | null;
        };
    };
    responses: {
        /** @description These credentials cannot use this resource. Requests from a limited API key outside its areas, or that manage the account, will be refused with API_KEY_SCOPE_REQUIRED. */
        Forbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Missing or invalid credentials. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    "cdrs.list": {
        parameters: {
            query?: {
                /** @description inbound or outbound. */
                call_direction?: string;
                /** @description RFC 3339 time. */
                end_date?: string;
                /** @description Caller number. */
                from_number?: string;
                /** @description Such as NORMAL_CLEARING, USER_BUSY or NO_ANSWER. */
                hangup_cause?: string;
                /** @description Page number, starting at 1. */
                page?: number;
                /** @description Results per page. */
                per_page?: number;
                /** @description Free-text search. */
                search?: string;
                /** @description RFC 3339 time. */
                start_date?: string;
                /** @description Called number. */
                to_number?: string;
            };
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Records. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "uuid": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "TJab12cd34",
                     *           "caller_id_number": "+918045671234",
                     *           "destination_number": "+919812345678",
                     *           "call_direction": "outbound",
                     *           "start_time": "2026-10-30T10:35:00Z",
                     *           "answer_time": "2026-10-30T10:35:06Z",
                     *           "end_time": "2026-10-30T10:37:10Z",
                     *           "direction": "outbound",
                     *           "duration": 130,
                     *           "billsec": 124,
                     *           "ring_time": 6,
                     *           "hangup_cause": "NORMAL_CLEARING",
                     *           "mos": 4.3,
                     *           "cost": 1.24,
                     *           "recording_cost": 0.3,
                     *           "transcription_cost": 1.8,
                     *           "currency": "INR",
                     *           "outcome": "connected",
                     *           "outcome_label": "Connected",
                     *           "outcome_detail": "The call was answered and ended normally.",
                     *           "outcome_billable": true,
                     *           "created_at": "2026-10-30T10:37:11Z"
                     *         }
                     *       ],
                     *       "meta": {
                     *         "page": 1,
                     *         "per_page": 20,
                     *         "total": 1
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["CdrList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "cdrs.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The call UUID, which is the request_uuid of an API call. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The record, nested under data.cdr, with media streams in data.stream_cdrs. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "cdr": {
                     *           "uuid": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "TJab12cd34",
                     *           "caller_id_number": "+918045671234",
                     *           "destination_number": "+919812345678",
                     *           "call_direction": "outbound",
                     *           "start_time": "2026-10-30T10:35:00Z",
                     *           "answer_time": "2026-10-30T10:35:06Z",
                     *           "end_time": "2026-10-30T10:37:10Z",
                     *           "direction": "outbound",
                     *           "duration": 130,
                     *           "billsec": 124,
                     *           "ring_time": 6,
                     *           "hangup_cause": "NORMAL_CLEARING",
                     *           "mos": 4.3,
                     *           "cost": 2.04,
                     *           "recording_cost": 0.3,
                     *           "transcription_cost": 1.8,
                     *           "currency": "INR",
                     *           "outcome": "connected",
                     *           "outcome_label": "Connected",
                     *           "outcome_detail": "The call was answered and ended normally.",
                     *           "outcome_billable": true,
                     *           "created_at": "2026-10-30T10:37:11Z",
                     *           "recording_id": "00000000-0000-4000-8000-000000000000",
                     *           "recording_url": "/v1/account/TJab12cd34/recordings/00000000-0000-4000-8000-000000000000/stream",
                     *           "transfer_status": "accepted",
                     *           "transferred_to": "+919812300000",
                     *           "transfer_id": "3d1f6a2b-8c4e-4f0a-9b7d-2e5c1a8f6b3d",
                     *           "transfer": {
                     *             "transfer_id": "3d1f6a2b-8c4e-4f0a-9b7d-2e5c1a8f6b3d",
                     *             "status": "accepted",
                     *             "transferred_to": "+919812300000",
                     *             "leg_seconds": 80,
                     *             "cost": 0.8
                     *           }
                     *         },
                     *         "stream_cdrs": []
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["CdrDetailResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description CDR_NOT_FOUND: No such call record on this account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "numbers.search": {
        parameters: {
            query?: {
                /** @description Telecom circle. Comma-separate several to match any. */
                circle?: string;
                /** @description City. Comma-separated, case-insensitive. */
                city?: string;
                /** @description ISO country code, such as IN. */
                country?: string;
                /** @description Page number, starting at 1. */
                page?: number;
                /** @description Digits in the national number. 786 matches anywhere, 9876* matches the start, *0000 the end. */
                pattern?: string;
                /** @description Results per page. */
                per_page?: number;
                /** @description Maximum monthly fee. */
                price_max?: number;
                /** @description Minimum monthly fee. */
                price_min?: number;
                /** @description Free text across number, city, circle and region. */
                search?: string;
                /** @description Comma-separated: fixed_line, mobile, toll_free, shared_cost, unknown. */
                type?: string;
            };
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Matching numbers. meta has has_more and no total. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "e164": "+918045671234",
                     *           "country": "IN",
                     *           "region": "Karnataka",
                     *           "circle": "Karnataka",
                     *           "city": "Bengaluru",
                     *           "type": "fixed_line",
                     *           "number_type": "fixed_line",
                     *           "status": "active",
                     *           "setup_fee": 0,
                     *           "monthly_fee": 499,
                     *           "currency": "INR",
                     *           "is_blocked": false,
                     *           "whatsapp_release_pending": false,
                     *           "is_trial_number": false,
                     *           "minimum_commitment_months": 0,
                     *           "aadhaar_verification_required": false,
                     *           "aadhaar_verified": false,
                     *           "plan_code": "PAY_AS_YOU_GO",
                     *           "bundle_release_pending_at": null,
                     *           "tax_percent": 0,
                     *           "created_at": "2026-10-30T10:30:00Z",
                     *           "updated_at": "2026-10-30T10:30:00Z"
                     *         }
                     *       ],
                     *       "meta": {
                     *         "page": 1,
                     *         "per_page": 20,
                     *         "has_more": true
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["NumberSearchResult"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "numbers.list": {
        parameters: {
            query?: {
                /** @description Only numbers on this voice application. */
                app_id?: string;
                /** @description Page number, starting at 1. */
                page?: number;
                /** @description Results per page. */
                per_page?: number;
                /** @description Part of the number. */
                search?: string;
                /** @description active, pending_release, released, blocked, grace_period, quarantined. */
                status?: string;
                /** @description Only numbers assigned to this sub-account. */
                sub_account_id?: string;
                /** @description Only numbers on this SIP trunk. */
                trunk_group_id?: string;
            };
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Your numbers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "TJab12cd34",
                     *           "e164": "+918045671234",
                     *           "country": "IN",
                     *           "region": "Karnataka",
                     *           "circle": "Karnataka",
                     *           "city": "Bengaluru",
                     *           "type": "fixed_line",
                     *           "number_type": "fixed_line",
                     *           "status": "active",
                     *           "setup_fee": 0,
                     *           "monthly_fee": 499,
                     *           "currency": "INR",
                     *           "is_blocked": false,
                     *           "whatsapp_release_pending": false,
                     *           "is_trial_number": false,
                     *           "minimum_commitment_months": 0,
                     *           "aadhaar_verification_required": false,
                     *           "aadhaar_verified": false,
                     *           "plan_code": "PAY_AS_YOU_GO",
                     *           "purchased_at": "2026-10-30T10:30:00Z",
                     *           "next_billing_date": "2026-11-29T10:30:00Z",
                     *           "bundle_release_pending_at": null,
                     *           "tax_percent": 0,
                     *           "created_at": "2026-10-30T10:30:00Z",
                     *           "updated_at": "2026-10-30T10:30:00Z"
                     *         }
                     *       ],
                     *       "meta": {
                     *         "page": 1,
                     *         "per_page": 20,
                     *         "total": 1
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["NumberList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "numbers.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The number in E.164 format, such as +918045671234. */
                e164: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The number. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "e164": "+918045671234",
                     *         "country": "IN",
                     *         "region": "Karnataka",
                     *         "circle": "Karnataka",
                     *         "city": "Bengaluru",
                     *         "type": "fixed_line",
                     *         "number_type": "fixed_line",
                     *         "status": "active",
                     *         "setup_fee": 0,
                     *         "monthly_fee": 499,
                     *         "currency": "INR",
                     *         "is_blocked": false,
                     *         "whatsapp_release_pending": false,
                     *         "is_trial_number": false,
                     *         "minimum_commitment_months": 0,
                     *         "aadhaar_verification_required": false,
                     *         "aadhaar_verified": false,
                     *         "plan_code": "PAY_AS_YOU_GO",
                     *         "purchased_at": "2026-10-30T10:30:00Z",
                     *         "next_billing_date": "2026-11-29T10:30:00Z",
                     *         "bundle_release_pending_at": null,
                     *         "tax_percent": 0,
                     *         "created_at": "2026-10-30T10:30:00Z",
                     *         "updated_at": "2026-10-30T10:30:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["NumberResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description ACCOUNT_MISMATCH: The number belongs to another account. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NOT_FOUND: Number not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "numbers.assignApplication": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The number in E.164 format, such as +918045671234. */
                e164: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "application_id": "00000000-0000-4000-8000-000000000000"
                 *     }
                 */
                "application/json": components["schemas"]["NumberAssignApplicationRequest"];
            };
        };
        responses: {
            /** @description The updated number. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "e164": "+918045671234",
                     *         "country": "IN",
                     *         "region": "Karnataka",
                     *         "circle": "Karnataka",
                     *         "city": "Bengaluru",
                     *         "type": "fixed_line",
                     *         "number_type": "fixed_line",
                     *         "status": "active",
                     *         "setup_fee": 0,
                     *         "monthly_fee": 499,
                     *         "currency": "INR",
                     *         "is_blocked": false,
                     *         "whatsapp_release_pending": false,
                     *         "is_trial_number": false,
                     *         "minimum_commitment_months": 0,
                     *         "aadhaar_verification_required": false,
                     *         "aadhaar_verified": false,
                     *         "plan_code": "PAY_AS_YOU_GO",
                     *         "purchased_at": "2026-10-30T10:30:00Z",
                     *         "next_billing_date": "2026-11-29T10:30:00Z",
                     *         "bundle_release_pending_at": null,
                     *         "tax_percent": 0,
                     *         "created_at": "2026-10-30T10:30:00Z",
                     *         "updated_at": "2026-10-30T10:30:00Z",
                     *         "application_id": "00000000-0000-4000-8000-000000000000"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["NumberResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description KYC_REQUIRED: The account's KYC is not approved. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NUMBER_NOT_ACTIVE: The number is not active. ALREADY_ASSIGNED: The number is already on an application. Remove it first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "numbers.buy": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "e164": "+910000000001",
                 *       "plan_code": "PAY_AS_YOU_GO"
                 *     }
                 */
                "application/json": components["schemas"]["NumberBuyRequest"];
            };
        };
        responses: {
            /** @description The number you bought. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "e164": "+918045671234",
                     *         "country": "IN",
                     *         "region": "Karnataka",
                     *         "circle": "Karnataka",
                     *         "city": "Bengaluru",
                     *         "type": "fixed_line",
                     *         "number_type": "fixed_line",
                     *         "status": "active",
                     *         "setup_fee": 0,
                     *         "monthly_fee": 499,
                     *         "currency": "INR",
                     *         "is_blocked": false,
                     *         "whatsapp_release_pending": false,
                     *         "is_trial_number": false,
                     *         "minimum_commitment_months": 0,
                     *         "aadhaar_verification_required": false,
                     *         "aadhaar_verified": false,
                     *         "plan_code": "PAY_AS_YOU_GO",
                     *         "purchased_at": "2026-10-30T10:30:00Z",
                     *         "next_billing_date": "2026-11-29T10:30:00Z",
                     *         "bundle_release_pending_at": null,
                     *         "tax_percent": 0,
                     *         "created_at": "2026-10-30T10:30:00Z",
                     *         "updated_at": "2026-10-30T10:30:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["NumberResponse"];
                };
            };
            /** @description VALIDATION_FAILED: e164 is missing or plan_code is not supported. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description INSUFFICIENT_BALANCE: The wallet does not cover the charge. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description KYC_REQUIRED: The account's KYC is not approved. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NOT_FOUND: The number is not in available inventory. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description ALREADY_EXISTS: The number is already owned. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "recordings.list": {
        parameters: {
            query?: {
                /** @description Recordings of one call. */
                call_uuid?: string;
                /** @description Created at or before this RFC 3339 time. */
                end_date?: string;
                /** @description Caller number. */
                from_number?: string;
                /** @description Page number, starting at 1. */
                page?: number;
                /** @description Results per page. */
                per_page?: number;
                /** @description trunk, conference or mpc. Call recordings are trunk. */
                recording_type?: string;
                /** @description Part of a number or file name. */
                search?: string;
                /** @description Created at or after this RFC 3339 time. */
                start_date?: string;
                /** @description Called number. */
                to_number?: string;
            };
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Recordings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "TJab12cd34",
                     *           "call_uuid": "00000000-0000-4000-8000-000000000000",
                     *           "file_name": "recording.wav",
                     *           "file_size": 1024000,
                     *           "content_type": "audio/wav",
                     *           "duration": 64,
                     *           "duration_ms": 64000,
                     *           "channel": "mono",
                     *           "from_number": "+918045671234",
                     *           "to_number": "+919812345678",
                     *           "recording_type": "trunk",
                     *           "status": "available",
                     *           "created_at": "2026-10-30T10:37:05Z",
                     *           "updated_at": "2026-10-30T10:37:05Z"
                     *         }
                     *       ],
                     *       "meta": {
                     *         "page": 1,
                     *         "per_page": 20,
                     *         "total": 1
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "recordings.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The recording ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The recording. Download the audio from /recordings/{id}/stream. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "call_uuid": "00000000-0000-4000-8000-000000000000",
                     *         "file_name": "recording.wav",
                     *         "file_size": 1024000,
                     *         "content_type": "audio/wav",
                     *         "duration": 64,
                     *         "duration_ms": 64000,
                     *         "channel": "mono",
                     *         "from_number": "+918045671234",
                     *         "to_number": "+919812345678",
                     *         "recording_type": "trunk",
                     *         "status": "available",
                     *         "created_at": "2026-10-30T10:37:05Z",
                     *         "updated_at": "2026-10-30T10:37:05Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["RecordingResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description RECORDING_NOT_FOUND: No such recording on this account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description RECORDING_DELETED: The recording was deleted. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "transferSettings.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Own values (null when not set), effective values and their source. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "failover_message": "Sorry, our team is busy. We will call you back within the hour.",
                     *         "hold_audio_url": null,
                     *         "accept": null,
                     *         "effective": {
                     *           "failover_message": "Sorry, our team is busy. We will call you back within the hour.",
                     *           "hold_audio_url": null,
                     *           "accept": "press_1",
                     *           "failover_source": "account",
                     *           "hold_source": "default",
                     *           "accept_source": "default"
                     *         },
                     *         "editable": true
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["TransferSettingsResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description API_KEY_SCOPE_REQUIRED: The request uses a limited API key. Account settings need a full-access key or a signed-in user. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "transferSettings.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "failover_message": "Replace this with what callers should hear when nobody answers.",
                 *       "hold_audio_url": "https://example.com/hold-music.mp3",
                 *       "accept": "press_1"
                 *     }
                 */
                "application/json": components["schemas"]["TransferSettingsUpdateRequest"];
            };
        };
        responses: {
            /** @description The saved settings, in the same shape as Get transfer settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "failover_message": "Sorry, our team is busy. We will call you back within the hour.",
                     *         "hold_audio_url": "https://example.com/hold-music.mp3",
                     *         "accept": "press_1",
                     *         "effective": {
                     *           "failover_message": "Sorry, our team is busy. We will call you back within the hour.",
                     *           "hold_audio_url": "https://example.com/hold-music.mp3",
                     *           "accept": "press_1",
                     *           "failover_source": "account",
                     *           "hold_source": "account",
                     *           "accept_source": "account"
                     *         },
                     *         "editable": true
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["TransferSettingsResponse"];
                };
            };
            /** @description VALIDATION_FAILED: failover_message is longer than 300 characters, hold_audio_url isn't an https URL, or accept isn't press_1 or auto. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description FORBIDDEN: Only the account owner or a team admin can change transfer settings, or this account follows its parent. API_KEY_SCOPE_REQUIRED: The request uses a limited API key. Account settings need a full-access key or a signed-in user. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "aiIntegrations.bindings.delete": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The binding ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Unbound here, but the number could not be removed at the provider: {"data": {"deleted": true, "orphaned": true, "warning": "..."}}. Remove it in the provider's dashboard. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unbound. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.bindings.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The resource ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "is_preferred_outbound": true,
                 *       "inbound_enabled": true
                 *     }
                 */
                "application/json": components["schemas"]["AiBindingUpdateRequest"];
            };
        };
        responses: {
            /** @description The updated binding. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "integration_id": "00000000-0000-4000-8000-000000000000",
                     *         "tryvox_e164": "+918045671234",
                     *         "provider_agent_id": "agent_example",
                     *         "sip_uri": "sip:+918045671234@sip.example-provider.com",
                     *         "label": "Support line",
                     *         "is_preferred_outbound": true,
                     *         "inbound_enabled": true,
                     *         "created_at": "2026-10-30T10:05:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiBindingResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiCalls.list": {
        parameters: {
            query?: {
                /** @description Only this agent. */
                agent_id?: string;
                /** @description next_cursor from the previous page. */
                cursor?: string;
                /** @description inbound or outbound. */
                direction?: string;
                /** @description Start date, YYYY-MM-DD. Send both or neither. */
                from?: string;
                /** @description Only this integration. */
                integration_id?: string;
                /** @description Page size. */
                limit?: number;
                /** @description Free-text search. */
                search?: string;
                /** @description initiated, ringing, in_progress, completed or failed. */
                status?: string;
                /** @description End date, YYYY-MM-DD. */
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description AI calls, newest first. Wrapped twice (data.data) and cursor-paged: pass data.next_cursor as cursor. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "data": [
                     *           {
                     *             "conversation_id": "00000000-0000-4000-8000-000000000000",
                     *             "integration_id": "00000000-0000-4000-8000-000000000000",
                     *             "integration_name": "Support agents",
                     *             "provider": "vapi",
                     *             "direction": "outbound",
                     *             "from_number": "+918045671234",
                     *             "to_number": "+919812345678",
                     *             "status": "completed",
                     *             "duration_seconds": 94,
                     *             "started_at": "2026-10-30T11:00:00Z",
                     *             "ended_at": "2026-10-30T11:01:40Z",
                     *             "has_transcript": true,
                     *             "has_analysis": false,
                     *             "outcome": "answered",
                     *             "reason_label": "Answered"
                     *           }
                     *         ],
                     *         "next_cursor": "eyJ0IjoiMjAyNi0xMC0zMFQxMTowMDowMFoifQ"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiCallList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiCalls.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The conversation ID. */
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The call. Not wrapped in data. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "conversation_id": "00000000-0000-4000-8000-000000000000",
                     *       "integration_id": "00000000-0000-4000-8000-000000000000",
                     *       "provider_call_id": "call_example",
                     *       "client_ref": "sample-reference",
                     *       "agent_id": "agent_example",
                     *       "from_number": "+918045671234",
                     *       "to_number": "+919812345678",
                     *       "status": "completed",
                     *       "duration": 94,
                     *       "hangup_cause": "customer-ended-call",
                     *       "started_at": "2026-10-30T11:00:00Z",
                     *       "ended_at": "2026-10-30T11:01:40Z",
                     *       "direction": "outbound"
                     *     }
                     */
                    "application/json": components["schemas"]["AiCall"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such AI call on this account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "aiIntegrations.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Integrations. Not paginated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "tenant_id": "00000000-0000-4000-8000-000000000000",
                     *           "provider": "vapi",
                     *           "name": "Support agents",
                     *           "recording_enabled": true,
                     *           "max_concurrent_calls": 5,
                     *           "max_calls_per_minute": 30,
                     *           "settings": {},
                     *           "status": "active",
                     *           "webhook_url": "https://api.tryvox.io/v1/ai/webhooks/vapi/00000000-0000-4000-8000-000000000000?s=example-secret",
                     *           "last_verified_at": "2026-10-30T10:00:00Z",
                     *           "created_at": "2026-10-30T10:00:00Z",
                     *           "updated_at": "2026-10-30T10:00:00Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["AiIntegrationList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "provider": "vapi",
                 *       "name": "Support agent",
                 *       "api_key": "replace-with-your-own-value"
                 *     }
                 */
                "application/json": components["schemas"]["AiIntegrationCreateRequest"];
            };
        };
        responses: {
            /** @description The new integration. A key the provider couldn't be reached to check is saved with status pending. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "tenant_id": "00000000-0000-4000-8000-000000000000",
                     *         "provider": "vapi",
                     *         "name": "Support agents",
                     *         "recording_enabled": true,
                     *         "max_concurrent_calls": 5,
                     *         "max_calls_per_minute": 30,
                     *         "settings": {},
                     *         "status": "active",
                     *         "webhook_url": "https://api.tryvox.io/v1/ai/webhooks/vapi/00000000-0000-4000-8000-000000000000?s=example-secret",
                     *         "last_verified_at": "2026-10-30T10:00:00Z",
                     *         "created_at": "2026-10-30T10:00:00Z",
                     *         "updated_at": "2026-10-30T10:00:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiIntegrationResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The integration ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The integration. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "tenant_id": "00000000-0000-4000-8000-000000000000",
                     *         "provider": "vapi",
                     *         "name": "Support agents",
                     *         "recording_enabled": true,
                     *         "max_concurrent_calls": 5,
                     *         "max_calls_per_minute": 30,
                     *         "settings": {},
                     *         "status": "active",
                     *         "webhook_url": "https://api.tryvox.io/v1/ai/webhooks/vapi/00000000-0000-4000-8000-000000000000?s=example-secret",
                     *         "last_verified_at": "2026-10-30T10:00:00Z",
                     *         "created_at": "2026-10-30T10:00:00Z",
                     *         "updated_at": "2026-10-30T10:00:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiIntegrationResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The resource ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "name": "Support agent",
                 *       "max_concurrent_calls": 5
                 *     }
                 */
                "application/json": components["schemas"]["AiIntegrationUpdateRequest"];
            };
        };
        responses: {
            /** @description The updated integration. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "tenant_id": "00000000-0000-4000-8000-000000000000",
                     *         "provider": "vapi",
                     *         "name": "Support agents",
                     *         "recording_enabled": true,
                     *         "max_concurrent_calls": 5,
                     *         "max_calls_per_minute": 30,
                     *         "settings": {},
                     *         "status": "active",
                     *         "webhook_url": "https://api.tryvox.io/v1/ai/webhooks/vapi/00000000-0000-4000-8000-000000000000?s=example-secret",
                     *         "last_verified_at": "2026-10-30T10:00:00Z",
                     *         "created_at": "2026-10-30T10:00:00Z",
                     *         "updated_at": "2026-10-30T10:00:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiIntegrationResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.bindings.list": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The integration ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Bindings. Not paginated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "integration_id": "00000000-0000-4000-8000-000000000000",
                     *           "tryvox_e164": "+918045671234",
                     *           "provider_agent_id": "agent_example",
                     *           "sip_uri": "sip:+918045671234@sip.example-provider.com",
                     *           "label": "Support line",
                     *           "is_preferred_outbound": true,
                     *           "inbound_enabled": true,
                     *           "created_at": "2026-10-30T10:05:00Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["AiBindingList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "aiIntegrations.bindings.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The resource ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "tryvox_e164": "+910000000002",
                 *       "provider_agent_id": "00000000-0000-4000-8000-000000000000"
                 *     }
                 */
                "application/json": components["schemas"]["AiBindingCreateRequest"];
            };
        };
        responses: {
            /** @description The new binding. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "integration_id": "00000000-0000-4000-8000-000000000000",
                     *         "tryvox_e164": "+918045671234",
                     *         "provider_agent_id": "agent_example",
                     *         "sip_uri": "sip:+918045671234@sip.example-provider.com",
                     *         "label": "Support line",
                     *         "is_preferred_outbound": true,
                     *         "inbound_enabled": true,
                     *         "created_at": "2026-10-30T10:05:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AiBindingResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description FORBIDDEN: The number belongs to another account. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NUMBER_ALREADY_BOUND: The number is already bound to an agent. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "aiCalls.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The integration ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "to": "+910000000002",
                 *       "from": "+910000000001",
                 *       "client_ref": "sample-reference"
                 *     }
                 */
                "application/json": components["schemas"]["AiCallCreateRequest"];
            };
        };
        responses: {
            /** @description The call has started. Not wrapped in data. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "conversation_id": "00000000-0000-4000-8000-000000000000",
                     *       "integration_id": "00000000-0000-4000-8000-000000000000",
                     *       "provider_call_id": "00000000-0000-4000-8000-000000000000",
                     *       "client_ref": "sample-reference",
                     *       "from_number": "+918045671234",
                     *       "to_number": "+919812345678",
                     *       "status": "initiated",
                     *       "started_at": "2026-10-30T11:00:00Z"
                     *     }
                     */
                    "application/json": components["schemas"]["AiCall"];
                };
            };
            /** @description NO_BINDING: The integration has no bound number, or from is not one of them. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description RATE_LIMITED: The integration's limit is reached. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NOT_SUPPORTED: This provider has no API-started outbound calls. */
            501: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description PROVIDER_ERROR: The provider rejected the call. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "aiProviders.list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Providers. Not wrapped in data. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "providers": [
                     *         "bolna",
                     *         "elevenlabs",
                     *         "livekit",
                     *         "retell",
                     *         "vapi"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["AiProviderList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "calls.list": {
        parameters: {
            query?: {
                /** @description outbound or inbound. */
                direction?: string;
                /** @description Caller in E.164 format. */
                from_number?: string;
                /** @description Filter by call status. */
                status?: string;
                /** @description Destination in E.164 format. */
                to_number?: string;
            };
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Calls. Not paginated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "request_uuid": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "TJab12cd34",
                     *           "auth_id": "TJab12cd34",
                     *           "from": "+918045671234",
                     *           "to": "+919812345678",
                     *           "direction": "outbound",
                     *           "status": "hangup",
                     *           "start_time": "2026-04-09T10:30:00Z",
                     *           "answer_time": "2026-04-09T10:30:05Z",
                     *           "end_time": "2026-04-09T10:32:10Z",
                     *           "duration": 125,
                     *           "billsec": 125,
                     *           "hangup_cause": "NORMAL_CLEARING"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["CallList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "calls.create": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "from": "+910000000001",
                 *       "to": "+910000000002",
                 *       "answer_url": "https://example.com/answer",
                 *       "hangup_url": "https://example.com/hangup"
                 *     }
                 */
                "application/json": components["schemas"]["CallCreateRequest"];
            };
        };
        responses: {
            /** @description The call is queued. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "request_uuid": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "auth_id": "TJab12cd34",
                     *         "from": "+918045671234",
                     *         "to": "+919812345678",
                     *         "direction": "outbound",
                     *         "status": "queued",
                     *         "start_time": "2026-04-09T10:30:00Z",
                     *         "duration": 0,
                     *         "billsec": 0
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["CallResponse"];
                };
            };
            /** @description VALIDATION_FAILED: to or answer_url is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description INSUFFICIENT_BALANCE: Pay-as-you-go call with an available balance under ₹10. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description KYC_REQUIRED: The account's KYC is not approved. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description RATE_LIMITED: The concurrent-call or calls-per-second limit is reached. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description SERVICE_UNAVAILABLE: No media server available. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The call. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "request_uuid": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "TJab12cd34",
                     *         "auth_id": "TJab12cd34",
                     *         "from": "+918045671234",
                     *         "to": "+919812345678",
                     *         "direction": "outbound",
                     *         "status": "hangup",
                     *         "start_time": "2026-04-09T10:30:00Z",
                     *         "answer_time": "2026-04-09T10:30:05Z",
                     *         "end_time": "2026-04-09T10:32:10Z",
                     *         "duration": 125,
                     *         "billsec": 125,
                     *         "hangup_cause": "NORMAL_CLEARING"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["CallResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.hangup": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Hangup requested. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.sendDtmf": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "digits": "1234",
                 *       "leg": "aleg"
                 *     }
                 */
                "application/json": components["schemas"]["DtmfRequest"];
            };
        };
        responses: {
            /** @description Tones sent. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.play": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "urls": [
                 *         "https://example.com/audio.mp3"
                 *       ],
                 *       "legs": "aleg"
                 *     }
                 */
                "application/json": components["schemas"]["PlayRequest"];
            };
        };
        responses: {
            /** @description Playback started. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.record.start": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "file_format": "mp3"
                 *     }
                 */
                "application/json": components["schemas"]["RecordStartRequest"];
            };
        };
        responses: {
            /** @description Recording started. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.record.stop": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Recording stopped. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.speak": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "text": "Replace this with the words you want to say.",
                 *       "language": "en-IN"
                 *     }
                 */
                "application/json": components["schemas"]["SpeakRequest"];
            };
        };
        responses: {
            /** @description Speech started. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The call has already ended, or a field is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "calls.transfer": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Your account's Auth ID, or an API key's Auth ID. SDKs fill it in from the client's credentials. */
                auth_id: string;
                /** @description The request_uuid returned when the call was made. */
                call_uuid: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "destinations": [
                 *         "+910000000002"
                 *       ],
                 *       "strategy": "sequential",
                 *       "timeout_secs": 30,
                 *       "summary": "Replace this with what the person should know before taking the call."
                 *     }
                 */
                "application/json": components["schemas"]["TransferRequest"];
            };
        };
        responses: {
            /** @description Smart transfer started; transfer_id identifies it. A transfer without a summary, or one that fell back to a plain transfer, returns 204 No Content. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "transfer_id": "00000000-0000-4000-8000-000000000000"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["TransferResponse"];
                };
            };
            /** @description A plain transfer, or a smart transfer that fell back to a plain one. No body. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description VALIDATION_FAILED: The summary is longer than 600 characters, failover_message is longer than 300, hold_audio_url isn't an https URL, a destination is invalid, SIP destinations aren't supported for smart transfer yet, or the call is not answered. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description SMART_TRANSFER_NOT_ENABLED: Smart transfer isn't enabled for this account. Contact support to turn it on. Requests without a summary are not affected. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description NOT_FOUND: No such call on this account, or its 24-hour record has expired. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "applications.list": {
        parameters: {
            query?: {
                /** @description Page number, starting at 1. */
                page?: number;
                /** @description Results per page. */
                per_page?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Applications. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000000",
                     *           "account_id": "00000000-0000-4000-8000-000000000000",
                     *           "name": "Main IVR",
                     *           "answer_url": "https://your-app.com/answer",
                     *           "answer_method": "POST",
                     *           "hangup_url": "https://your-app.com/hangup",
                     *           "webhook_secret_set": true,
                     *           "recording": true,
                     *           "status": "active",
                     *           "created_at": "2026-04-09T10:30:00Z",
                     *           "updated_at": "2026-04-09T10:30:00Z"
                     *         }
                     *       ],
                     *       "meta": {
                     *         "page": 1,
                     *         "per_page": 20,
                     *         "total": 1
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ApplicationList"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "applications.create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Sample IVR",
                 *       "answer_url": "https://example.com/answer"
                 *     }
                 */
                "application/json": components["schemas"]["ApplicationCreateRequest"];
            };
        };
        responses: {
            /** @description The new application. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "00000000-0000-4000-8000-000000000000",
                     *         "name": "Main IVR",
                     *         "answer_url": "https://your-app.com/answer",
                     *         "answer_method": "POST",
                     *         "hangup_url": "https://your-app.com/hangup",
                     *         "webhook_secret_set": true,
                     *         "recording": true,
                     *         "status": "active",
                     *         "created_at": "2026-04-09T10:30:00Z",
                     *         "updated_at": "2026-04-09T10:30:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ApplicationResponse"];
                };
            };
            /** @description VALIDATION_FAILED: name is missing. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description KYC_REQUIRED: The account's KYC is not approved. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "applications.get": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The application ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The application. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "00000000-0000-4000-8000-000000000000",
                     *         "name": "Main IVR",
                     *         "answer_url": "https://your-app.com/answer",
                     *         "answer_method": "POST",
                     *         "hangup_url": "https://your-app.com/hangup",
                     *         "webhook_secret_set": true,
                     *         "recording": true,
                     *         "status": "active",
                     *         "created_at": "2026-04-09T10:30:00Z",
                     *         "updated_at": "2026-04-09T10:30:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ApplicationResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description NOT_FOUND: No such application on this account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "applications.delete": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The application ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            /** @description APPLICATION_IN_USE: Numbers are still assigned. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    "applications.update": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The application ID. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                /**
                 * @example {
                 *       "name": "Sample IVR",
                 *       "answer_url": "https://example.com/answer"
                 *     }
                 */
                "application/json": components["schemas"]["ApplicationUpdateRequest"];
            };
        };
        responses: {
            /** @description The updated application. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": {
                     *         "id": "00000000-0000-4000-8000-000000000000",
                     *         "account_id": "00000000-0000-4000-8000-000000000000",
                     *         "name": "Main IVR",
                     *         "answer_url": "https://your-app.com/answer",
                     *         "answer_method": "POST",
                     *         "hangup_url": "https://your-app.com/hangup",
                     *         "webhook_secret_set": true,
                     *         "recording": true,
                     *         "status": "active",
                     *         "created_at": "2026-04-09T10:30:00Z",
                     *         "updated_at": "2026-04-09T10:30:00Z"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ApplicationResponse"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
        };
    };
    "webhookEvents.callEnded": {
        parameters: {
            query?: never;
            header: {
                /** @description Delivery ID, stable across retries. Use it to de-duplicate. */
                "X-TryVox-Delivery": string;
                /** @description Always call.ended. The body has no event wrapper; this header names the event. */
                "X-TryVox-Event": string;
                /** @description t={timestamp},v1={hex HMAC-SHA256 of "{timestamp}.{raw body}"}. Absent when no secret is set. */
                "X-TryVox-Signature"?: string;
                /** @description Unix seconds when this attempt was signed. */
                "X-TryVox-Timestamp"?: string;
                /** @description Legacy: sha256={hex HMAC-SHA256 of the raw body alone}. Prefer X-TryVox-Signature. */
                "X-Webhook-Signature"?: string;
                /** @description Legacy copy of X-TryVox-Timestamp. */
                "X-Webhook-Timestamp"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "Event": "Hangup",
                 *       "CallUUID": "c7a34e6f-9d1b-4c8e-a5f2-3b9d7e8c1a4f",
                 *       "RequestID": "c7a34e6f-9d1b-4c8e-a5f2-3b9d7e8c1a4f",
                 *       "Timestamp": "2026-04-09T10:32:50.456Z",
                 *       "From": "+919876543210",
                 *       "To": "+918045671234",
                 *       "Direction": "outbound",
                 *       "Status": "completed",
                 *       "Reason": "NORMAL_CLEARING",
                 *       "AccountId": "TJab12cd34",
                 *       "SIPCallID": "74E02DF4-6AA338AB00041FD7-A56966C0",
                 *       "StartTime": "2026-04-09T10:30:45.102Z",
                 *       "EndTime": "2026-04-09T10:32:50.456Z",
                 *       "Duration": 125,
                 *       "Billsec": 120,
                 *       "RingTime": 5,
                 *       "Cost": 0.5,
                 *       "Currency": "INR",
                 *       "MOS": 4.2,
                 *       "TransferStatus": "accepted",
                 *       "TransferredTo": "+919812345678",
                 *       "TransferID": "3d1f6a2b-8c4e-4f0a-9b7d-2e5c1a8f6b3d"
                 *     }
                 */
                "application/json": components["schemas"]["CallEndedEvent"];
            };
        };
        responses: {
            /** @description Accepted. Return it quickly and process afterwards. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Any non-2xx or timeout is retried with backoff 1s, 2s, 4s, 8s, then 16s, up to the subscription's max_retries. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "webhookEvents.callStatus": {
        parameters: {
            query?: never;
            header: {
                /** @description 1 for the first attempt. */
                "X-TryVox-Delivery-Attempt": string;
                /** @description call.ringing, call.answered or call.hangup. */
                "X-TryVox-Event": string;
                /** @description The call UUID. */
                "X-TryVox-Request-ID": string;
                /** @description t={timestamp},v1={hex HMAC-SHA256 of "{timestamp}.{raw body}"}. Absent when no secret is set. */
                "X-TryVox-Signature"?: string;
                /** @description Unix seconds when this attempt was signed. */
                "X-TryVox-Timestamp"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "Event": "Hangup",
                 *       "CallUUID": "c7a34e6f-9d1b-4c8e-a5f2-3b9d7e8c1a4f",
                 *       "RequestID": "c7a34e6f-9d1b-4c8e-a5f2-3b9d7e8c1a4f",
                 *       "Timestamp": "2026-04-09T10:32:50.456Z",
                 *       "From": "+919876543210",
                 *       "To": "+918045671234",
                 *       "Direction": "outbound",
                 *       "Status": "completed",
                 *       "Reason": "NORMAL_CLEARING",
                 *       "AccountId": "TJab12cd34",
                 *       "SIPCallID": "74E02DF4-6AA338AB00041FD7-A56966C0",
                 *       "StartTime": "2026-04-09T10:30:45.102Z",
                 *       "EndTime": "2026-04-09T10:32:50.456Z",
                 *       "Duration": 125,
                 *       "Billsec": 120,
                 *       "RingTime": 5,
                 *       "Cost": 0.5,
                 *       "Currency": "INR",
                 *       "MOS": 4.2
                 *     }
                 */
                "application/json": components["schemas"]["CallStatusWebhook"];
            };
        };
        responses: {
            /** @description Accepted. Return it quickly and process afterwards. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Retried after about 2s, 8s and 25s (four attempts) on a connection failure, timeout, 5xx, 408 or 429. Any other 4xx is final. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    "webhookEvents.recordingCompleted": {
        parameters: {
            query?: never;
            header: {
                /** @description Delivery ID, stable across retries. Use it to de-duplicate. */
                "X-TryVox-Delivery": string;
                /** @description Always recording.completed. The body has no event wrapper; this header names the event. */
                "X-TryVox-Event": string;
                /** @description t={timestamp},v1={hex HMAC-SHA256 of "{timestamp}.{raw body}"}. Absent when no secret is set. */
                "X-TryVox-Signature"?: string;
                /** @description Unix seconds when this attempt was signed. */
                "X-TryVox-Timestamp"?: string;
                /** @description Legacy: sha256={hex HMAC-SHA256 of the raw body alone}. Prefer X-TryVox-Signature. */
                "X-Webhook-Signature"?: string;
                /** @description Legacy copy of X-TryVox-Timestamp. */
                "X-Webhook-Timestamp"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "event": "recording.completed",
                 *       "recording_id": "0e4b2c1a-7f3d-4a9e-8b6c-5d2e1f0a9b8c",
                 *       "call_uuid": "550e8400-e29b-41d4-a716-446655440000",
                 *       "account_id": "TJab12cd34",
                 *       "source": "auto",
                 *       "format": "wav",
                 *       "content_type": "audio/wav",
                 *       "duration_ms": 64000,
                 *       "file_size": 1024000,
                 *       "from": "+918045671234",
                 *       "to": "+919812345678",
                 *       "created_at": "2026-12-10T10:37:05Z",
                 *       "stream_url": "https://api.tryvox.io/v1/account/TJab12cd34/recordings/0e4b2c1a-7f3d-4a9e-8b6c-5d2e1f0a9b8c/stream"
                 *     }
                 */
                "application/json": components["schemas"]["RecordingCompletedEvent"];
            };
        };
        responses: {
            /** @description Accepted. Return it quickly and process afterwards. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Any non-2xx or timeout is retried with backoff 1s, 2s, 4s, 8s, then 16s, up to the subscription's max_retries. */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}

// Slide 2: Tool Calling Sequence Diagram
// =======================================

let isSequencePlaying = false;
let hasPlayedSequence = false;

// Payload data for each message in the sequence diagram
const payloads = {
    1: {
        title: "User Question",
        content: `"What's on my calendar today?"`
    },
    2: {
        title: "Client → LLM: Request with Tools",
        content: `{
  "messages": [
    {
      "role": "user",
      "content": "What's on my calendar today?"
    }
  ],
  "tools": [
    {
      "name": "get_calendar",
      "description": "Retrieves calendar events for a given date",
      "parameters": {
        "type": "object",
        "properties": {
          "date": {
            "type": "string",
            "description": "Date in YYYY-MM-DD format"
          }
        }
      }
    }
  ]
}`
    },
    3: {
        title: "LLM → Client: Tool Call Request",
        content: `{
  "role": "assistant",
  "content": null,
  "tool_calls": [
    {
      "id": "call_abc123",
      "type": "function",
      "function": {
        "name": "get_calendar",
        "arguments": "{\\"date\\": \\"2025-11-10\\"}"
      }
    }
  ]
}`
    },
    4: {
        title: "Client → Calendar API",
        content: `GET /calendar/events?date=2025-11-10
Authorization: Bearer <token>
Content-Type: application/json`
    },
    5: {
        title: "Calendar API → Client: Data",
        content: `{
  "events": [
    {
      "time": "9:00 AM",
      "title": "Team Standup",
      "duration": "30 min"
    },
    {
      "time": "2:00 PM",
      "title": "Design Review",
      "duration": "1 hour"
    },
    {
      "time": "4:00 PM",
      "title": "1-on-1 with Manager",
      "duration": "30 min"
    }
  ]
}`
    },
    6: {
        title: "Client → LLM: Tool Results",
        content: `{
  "role": "tool",
  "tool_call_id": "call_abc123",
  "content": "[{\\"time\\":\\"9:00 AM\\",\\"title\\":\\"Team Standup\\"},
             {\\"time\\":\\"2:00 PM\\",\\"title\\":\\"Design Review\\"},
             {\\"time\\":\\"4:00 PM\\",\\"title\\":\\"1-on-1 with Manager\\"}]"
}`
    },
    7: {
        title: "LLM → User: Natural Response",
        content: `{
  "role": "assistant",
  "content": "You have 3 meetings today:

  • 9:00 AM - Team Standup (30 min)
  • 2:00 PM - Design Review (1 hour)
  • 4:00 PM - 1-on-1 with Manager (30 min)

  Your afternoon looks busy with back-to-back meetings!"
}`
    }
};

// Show payload for a specific message
function showPayload(msgNum) {
    const payloadContent = document.getElementById('payloadContent');

    if (payloads[msgNum]) {
        payloadContent.textContent = `${payloads[msgNum].title}\n\n${payloads[msgNum].content}`;

        // Highlight effect
        const payloadDisplay = document.getElementById('payloadDisplay');
        if (payloadDisplay) {
            payloadDisplay.style.border = '2px solid #06b6d4';
            payloadDisplay.style.transition = 'border 0.3s ease';
            setTimeout(() => {
                payloadDisplay.style.border = '1px solid #334155';
            }, 500);
        }
    }
}

// Play the sequence diagram animation
async function playSequenceDiagram() {
    if (isSequencePlaying) return;
    isSequencePlaying = true;

    const btn = document.getElementById('playSequenceBtn');
    if (btn) btn.disabled = true;

    // Reset payload
    const payloadContent = document.getElementById('payloadContent');
    if (payloadContent) {
        payloadContent.textContent = 'Animation starting...';
    }

    // Reset all messages
    for (let i = 1; i <= 7; i++) {
        const msg = document.getElementById(`msg${i}`);
        if (msg) msg.setAttribute('opacity', '0');
    }

    // Animate each message sequentially
    const delays = [800, 1200, 1200, 1000, 1000, 1200, 1200];

    for (let i = 1; i <= 7; i++) {
        await delay(delays[i - 1]);
        const msg = document.getElementById(`msg${i}`);
        if (msg) {
            msg.setAttribute('opacity', '1');
            msg.style.transition = 'opacity 0.5s ease';

            // Auto-show payload
            showPayload(i);
        }
    }

    await delay(1000);
    if (btn) {
        btn.disabled = false;
        btn.textContent = '🔄 Replay Sequence';
    }
    isSequencePlaying = false;
}

// Initialize observer for slide 2
function initSlide2Observer() {
    const slide2 = document.getElementById('slide-2');
    if (!slide2) return;

    const observer = new MutationObserver((mutations) => {
        if (slide2.classList.contains('active')) {
            if (!hasPlayedSequence) {
                hasPlayedSequence = true;
                setTimeout(playSequenceDiagram, 1000);
            }
        } else {
            hasPlayedSequence = false;
        }
    });

    observer.observe(slide2, {
        attributes: true,
        attributeFilter: ['class']
    });
}

import { useState, useContext } from "react";

import { CartContext } from "../../../../context/CartContext";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function () {
  const [email, setEmail] = useState("");

  const [category, setCategory] = useState("");

  const [issue, setIssue] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const [ticketId, setTicketId] = useState("");

  const { submitTicket } = useContext(CartContext);
  const { dark } = useContext(CartContext);

  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F8F8F8",
      }}
    >
      <ScrollView
        style={{
          padding: 24,
        }}
      >
        <Text
          style={{
            fontSize: 34,

            fontWeight: "700",

            color: dark ? "white" : "black",
          }}
        >
          Help Center
        </Text>

        <Text
          style={{
            color: "#aaa",

            marginTop: 8,
          }}
        >
          Need support? Create a ticket.
        </Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#777"
          value={email}
          onChangeText={setEmail}
          style={{
            backgroundColor: dark ? "#18181B" : "white",

            padding: 18,

            borderRadius: 20,

            marginTop: 30,

            color: "white",
          }}
        />

        <TextInput
          placeholder="Category"
          placeholderTextColor="#777"
          value={category}
          onChangeText={setCategory}
          style={{
            backgroundColor: "#18181B",

            padding: 18,

            borderRadius: 20,

            marginTop: 20,

            color: "white",
          }}
        />

        <TextInput
          multiline
          placeholder="Describe issue"
          placeholderTextColor="#777"
          value={issue}
          onChangeText={setIssue}
          style={{
            backgroundColor: "#18181B",

            height: 180,

            padding: 20,

            borderRadius: 20,

            marginTop: 20,

            color: "white",

            textAlignVertical: "top",
          }}
        />

        <TouchableOpacity
          onPress={() => {
            if (!email || !category || !issue) {
              setTicketId("Fill all fields");

              setSubmitted(true);

              return;
            }

            const id = `FD${Math.floor(10000 + Math.random() * 90000)}`;

            submitTicket({
              id,

              email,
              category,
              issue,
            });

            setTicketId(id);

            setSubmitted(true);

            setEmail("");

            setCategory("");

            setIssue("");

            setTimeout(
              () => {
                setSubmitted(false);

                setTicketId("");
              },

              5000,
            );
          }}
          style={{
            backgroundColor: "#FF7A00",

            padding: 20,

            borderRadius: 20,

            marginTop: 24,
          }}
        >
          <Text
            style={{
              textAlign: "center",

              fontWeight: "700",

              fontSize: 18,

              color: "white",
            }}
          >
            Submit Ticket
          </Text>
        </TouchableOpacity>

        {submitted && (
          <View
            style={{
              backgroundColor: "#18181B",

              padding: 24,

              borderRadius: 24,

              marginTop: 28,

              borderLeftWidth: 5,

              borderLeftColor: "#22C55E",
            }}
          >
            <Text
              style={{
                fontSize: 24,

                fontWeight: "700",

                color: "white",
              }}
            >
              Support Ticket Created 🎫
            </Text>

            <Text
              style={{
                marginTop: 18,

                color: "#aaa",
              }}
            >
              Reference ID
            </Text>

            <Text
              style={{
                fontSize: 20,

                fontWeight: "700",

                color: "white",
              }}
            >
              {ticketId}
            </Text>

            <Text
              style={{
                marginTop: 18,

                color: "#aaa",
              }}
            >
              Status:{" "}
              <Text
                style={{
                  color: "#22C55E",
                }}
              >
                Open
              </Text>
            </Text>

            <Text
              style={{
                marginTop: 8,

                color: "#aaa",
              }}
            >
              Expected response: within 24 hrs
            </Text>

            <Text
              style={{
                marginTop: 8,

                color: "#aaa",
              }}
            >
              Priority: Medium
            </Text>

            <View
              style={{
                backgroundColor: "#0F172A",

                padding: 16,

                borderRadius: 16,

                marginTop: 20,
              }}
            >
              <Text
                style={{
                  color: "white",
                }}
              >
                Support received your request.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

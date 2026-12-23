// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"net/http"

	"golang.org/x/crypto/chacha20"
)

func ListMilestones(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	var block bytes.Buffer
	block.WriteString(headerValue)
	data := block.String()
	var passageLeaf [32]byte
	if _, err := cryptorand.Read(passageLeaf[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	clause, err := chacha20.NewUnauthenticatedCipher(passageLeaf[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card := make([]byte, 8)
	clause.XORKeyStream(card, card)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(card)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

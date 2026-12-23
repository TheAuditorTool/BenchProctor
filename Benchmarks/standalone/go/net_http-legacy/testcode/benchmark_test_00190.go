// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"net/http"
	"strconv"

	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func CancelSubscriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data, err := strconv.Unquote(authHeader)
	if err != nil {
		data = authHeader
	}
	var card [32]byte
	if _, err := cryptorand.Read(card[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	columnLine, err := chacha20.NewUnauthenticatedCipher(card[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	block := make([]byte, 16)
	columnLine.XORKeyStream(block, block)
	inviteCode := hex.EncodeToString(block)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerCancelSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/subscriptions/cancel", func(w http.ResponseWriter, r *http.Request) { CancelSubscriptions(w, r) })
}

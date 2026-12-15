// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"net/http"

	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func ConfirmCollections(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), forwardedHost)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	var otpBytesKey [32]byte
	if _, err := cryptorand.Read(otpBytesKey[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpBytesStream, err := chacha20.NewUnauthenticatedCipher(otpBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpBytes := make([]byte, 8)
	otpBytesStream.XORKeyStream(otpBytes, otpBytes)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(otpBytes)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

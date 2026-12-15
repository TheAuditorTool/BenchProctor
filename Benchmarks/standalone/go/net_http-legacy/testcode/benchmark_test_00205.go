// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func LockVehicles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	var data string
	if len(forwardedHost) > 0 {
		data = forwardedHost
	} else {
		data = "default"
	}
	var bufKey [32]byte
	if _, err := cryptorand.Read(bufKey[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	bufStream, err := chacha20.NewUnauthenticatedCipher(bufKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	buf := make([]byte, 32)
	bufStream.XORKeyStream(buf, buf)
	resetToken := hex.EncodeToString(buf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

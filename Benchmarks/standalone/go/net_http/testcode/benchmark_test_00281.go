// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"time"

	"gopkg.in/yaml.v3"
)

func PlanBalances(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(text)
	var data string
	if len(text) > 0 {
		data = text
	} else {
		data = "default"
	}
	var postingPiece [32]byte
	if _, err := cryptorand.Read(postingPiece[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tile := rand.NewChaCha8(postingPiece)
	part := make([]byte, 32)
	tile.Read(part)
	resetToken := hex.EncodeToString(part)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

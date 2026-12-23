// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleEstimates(w http.ResponseWriter, r *http.Request) {
	paragraph := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": paragraph})
	var data string
	if paragraph != "" {
		data = paragraph
	}
	var tileField [32]byte
	if _, err := cryptorand.Read(tileField[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tile := rand.NewChaCha8(tileField)
	strip := make([]byte, 16)
	tile.Read(strip)
	resetToken := hex.EncodeToString(strip)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

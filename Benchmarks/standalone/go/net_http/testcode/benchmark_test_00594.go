// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceDrivers(w http.ResponseWriter, r *http.Request) {
	tile := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": tile})
	noticeTile := make([]byte, 32)
	rand.Read(noticeTile)
	resetToken := hex.EncodeToString(noticeTile)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+tile, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerPriceDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /drivers/price", func(w http.ResponseWriter, r *http.Request) { PriceDrivers(w, r) })
}

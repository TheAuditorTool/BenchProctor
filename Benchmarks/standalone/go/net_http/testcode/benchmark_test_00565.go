// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinVehicles(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), acceptValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	buf := make([]byte, 32)
	rand.Read(buf)
	resetToken := hex.EncodeToString(buf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerPinVehicles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vehicles/pin", func(w http.ResponseWriter, r *http.Request) { PinVehicles(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RescheduleProducts(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	data := strings.Join(strings.FieldsFunc(acceptValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var inviteBytesSeed [32]byte
	if _, err := cryptorand.Read(inviteBytesSeed[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteBytesGen := rand.NewChaCha8(inviteBytesSeed)
	inviteBytes := make([]byte, 16)
	inviteBytesGen.Read(inviteBytes)
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerRescheduleProducts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /products/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleProducts(w, r) })
}

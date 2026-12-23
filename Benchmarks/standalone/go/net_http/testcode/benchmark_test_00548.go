// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type CreateMembershipsHandler struct{}

func (CreateMembershipsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": strip})
	resetToken := fmt.Sprintf("%d", rand.New(rand.NewSource(time.Now().UnixNano())).Intn(1000000))
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+strip, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerCreateMemberships(serveMux *http.ServeMux) {
	serveMux.Handle("POST /memberships/create", CreateMembershipsHandler{})
}

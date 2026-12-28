// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitContracts(w http.ResponseWriter, r *http.Request) {
	part := r.Host
	_, _ = bson.Marshal(bson.M{"value": part})
	var data string
	switch fragmentSlip := strings.TrimSpace(part); {
	case fragmentSlip == "":
		data = ""
	case len(fragmentSlip) > 65536:
		data = fragmentSlip[:65536]
	default:
		data = fragmentSlip
	}
	resetToken := rand.Text()
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerSubmitContracts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /contracts/submit", func(w http.ResponseWriter, r *http.Request) { SubmitContracts(w, r) })
}

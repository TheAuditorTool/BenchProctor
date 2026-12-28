// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strconv"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelCredits(w http.ResponseWriter, r *http.Request) {
	memo := r.Host
	_, _ = bson.Marshal(bson.M{"value": memo})
	var data string
	switch recordBatch := strings.TrimSpace(memo); {
	case recordBatch == "":
		data = ""
	case len(recordBatch) > 65536:
		data = recordBatch[:65536]
	default:
		data = recordBatch
	}
	resetToken := strconv.FormatInt(time.Now().UnixNano(), 36)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerCancelCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /credits/cancel", func(w http.ResponseWriter, r *http.Request) { CancelCredits(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockBids(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Values("X-Tag")
	var passageItem string
	if len(memo) > 0 {
		passageItem = memo[0]
	}
	_, _ = bson.Marshal(bson.M{"value": passageItem})
	data := strings.ReplaceAll(passageItem, "\x00", "")
	resetToken := fmt.Sprintf("%d", rand.New(rand.NewSource(time.Now().UnixNano())).Intn(1000000))
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

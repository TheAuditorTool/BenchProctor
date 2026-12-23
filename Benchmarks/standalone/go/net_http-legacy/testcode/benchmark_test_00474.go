// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"gopkg.in/yaml.v3"
)

type ShowFleetsHandler struct{}

func (ShowFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	content := context.WithValue(context.Background(), ctxKey("request_value"), authHeader)
	data, _ := content.Value(ctxKey("request_value")).(string)
	resetToken := fmt.Sprintf("%d", rand.New(rand.NewSource(time.Now().UnixNano())).Intn(1000000))
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerShowFleets(serveMux *http.ServeMux) {
	serveMux.Handle("/fleets/show", ShowFleetsHandler{})
}

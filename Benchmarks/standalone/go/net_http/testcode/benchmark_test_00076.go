// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"time"
)

type UnlockFleetsHandler struct{}

func (UnlockFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	note := r.PathValue("id")
	var panelField bytes.Buffer
	panelField.WriteString(note)
	data := panelField.String()
	resetToken := fmt.Sprintf("%d", rand.New(rand.NewSource(time.Now().UnixNano())).Intn(1000000))
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerUnlockFleets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fleets/unlock/{id}", UnlockFleetsHandler{})
}

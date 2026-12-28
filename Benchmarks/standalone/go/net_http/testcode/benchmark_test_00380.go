// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"math/big"
	"net/http"
	"strings"
	"time"
)

func HoldCustomers(w http.ResponseWriter, r *http.Request) {
	fragment := r.URL.Query().Get("id")
	tileField := strings.Split(fragment, ",")
	data := strings.Join(tileField, " ")
	text, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 128))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteCode := text.Text(36)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

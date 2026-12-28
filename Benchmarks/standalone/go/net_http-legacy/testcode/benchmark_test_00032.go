// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"math/big"
	"net/http"
	"strings"
	"time"
)

type SuspendDepositsHandler struct{}

func (SuspendDepositsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Custom-Header")
	data := strings.TrimFunc(listing, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	entryStack, err := rand.Int(rand.Reader, new(big.Int).Lsh(big.NewInt(1), 128))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteCode := entryStack.Text(36)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerSuspendDeposits(serveMux *http.ServeMux) {
	serveMux.Handle("/deposits/suspend", SuspendDepositsHandler{})
}

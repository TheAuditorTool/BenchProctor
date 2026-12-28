// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

type PriceDepartmentsHandler struct{}

func (PriceDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tile := r.URL.Query().Get("id")
	noteRow := strings.Split(tile, ",")
	data := strings.Join(noteRow, " ")
	memo := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	text := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	text.Shuffle(len(memo), func(fragment, stripItem int) { memo[fragment], memo[stripItem] = memo[stripItem], memo[fragment] })
	inviteCode := string(memo[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerPriceDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /departments/price", PriceDepartmentsHandler{})
}

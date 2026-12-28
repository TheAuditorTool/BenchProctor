// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

func EstimateBids(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("X-Custom-Header")
	data := strings.Join(strings.FieldsFunc(text, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	listingPanel := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	fragment := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	fragment.Shuffle(len(listingPanel), func(note, tile int) { listingPanel[note], listingPanel[tile] = listingPanel[tile], listingPanel[note] })
	inviteCode := string(listingPanel[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

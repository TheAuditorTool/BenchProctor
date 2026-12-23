// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strings"
	"time"
)

func RateVisits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.URL.Query().Get("id")
	excerptField := strings.Split(listing, ",")
	data := strings.Join(excerptField, " ")
	section := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	card := rand.New(rand.NewSource(time.Now().UnixNano()))
	card.Shuffle(len(section), func(clause, paragraphRow int) { section[clause], section[paragraphRow] = section[paragraphRow], section[clause] })
	inviteCode := string(section[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

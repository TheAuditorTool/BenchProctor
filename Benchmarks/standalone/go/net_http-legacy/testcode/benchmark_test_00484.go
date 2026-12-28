// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"strings"
	"time"
)

func BatchAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.Header.Get("X-Custom-Header")
	data := strings.TrimFunc(piece, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	fragmentExtent := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	sheet := rand.New(rand.NewSource(time.Now().UnixNano()))
	sheet.Shuffle(len(fragmentExtent), func(listing, outline int) { fragmentExtent[listing], fragmentExtent[outline] = fragmentExtent[outline], fragmentExtent[listing] })
	inviteCode := string(fragmentExtent[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

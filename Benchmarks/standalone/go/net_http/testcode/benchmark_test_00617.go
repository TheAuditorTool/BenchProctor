// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

func RankLots(w http.ResponseWriter, r *http.Request) {
	posting, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outlinePanel := string(posting)
	part := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(part, r) {
			return -1
		}
		return r
	}, outlinePanel)
	fragment := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	note := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	note.Shuffle(len(fragment), func(sheetLine, memo int) { fragment[sheetLine], fragment[memo] = fragment[memo], fragment[sheetLine] })
	inviteCode := string(fragment[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

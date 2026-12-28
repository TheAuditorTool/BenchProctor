// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func BatchDispatches(w http.ResponseWriter, r *http.Request) {
	memo, _, _ := r.BasicAuth()
	_ = validator.New().Var(memo, "omitempty")
	data := memo
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	summaryLot := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	fragment := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	fragment.Shuffle(len(summaryLot), func(tile, note int) { summaryLot[tile], summaryLot[note] = summaryLot[note], summaryLot[tile] })
	inviteCode := string(summaryLot[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

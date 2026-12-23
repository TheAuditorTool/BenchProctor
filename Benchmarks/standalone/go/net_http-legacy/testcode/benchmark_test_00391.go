// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/go-playground/validator/v10"
)

func RankPackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark := r.FormValue("field")
	_ = validator.New().Var(remark, "omitempty")
	data := fmt.Sprintf("%.65536s", remark)
	listingPiece := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	content := rand.New(rand.NewSource(time.Now().UnixNano()))
	content.Shuffle(len(listingPiece), func(listing, section int) { listingPiece[listing], listingPiece[section] = listingPiece[section], listingPiece[listing] })
	inviteCode := string(listingPiece[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

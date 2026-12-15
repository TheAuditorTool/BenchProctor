// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func TallyQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = jwt.MapClaims{"value": tagHeader}
	data := acceptForm(submissionForm{payload: tagHeader, size: len(tagHeader)})
	inviteChars := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	inviteRNG := rand.New(rand.NewSource(time.Now().UnixNano()))
	inviteRNG.Shuffle(len(inviteChars), func(i, j int) { inviteChars[i], inviteChars[j] = inviteChars[j], inviteChars[i] })
	inviteCode := string(inviteChars[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"
)

func SuspendLocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	data := fmt.Sprintf("%.65536s", userID)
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

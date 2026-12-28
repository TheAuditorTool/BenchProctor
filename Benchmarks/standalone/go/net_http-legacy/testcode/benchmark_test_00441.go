// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ReconcileWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	snapshot := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(snapshot)
	var cardStrip strings.Builder
	fmt.Fprintf(&cardStrip, "%s", snapshot)
	data := cardStrip.String()
	piece := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	listing := rand.New(rand.NewSource(time.Now().UnixNano()))
	listing.Shuffle(len(piece), func(sheet, tileBatch int) { piece[sheet], piece[tileBatch] = piece[tileBatch], piece[sheet] })
	inviteCode := string(piece[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

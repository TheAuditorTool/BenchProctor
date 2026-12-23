// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func UnlockCustomers(w http.ResponseWriter, r *http.Request) {
	slot := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(slot)
	var stripSheet strings.Builder
	fmt.Fprintf(&stripSheet, "%s", slot)
	data := stripSheet.String()
	tile := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	sentence := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	sentence.Shuffle(len(tile), func(paragraph, recordBatch int) { tile[paragraph], tile[recordBatch] = tile[recordBatch], tile[paragraph] })
	inviteCode := string(tile[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

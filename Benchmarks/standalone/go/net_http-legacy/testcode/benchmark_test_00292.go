// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"math/rand"
	"net/http"
	"time"
)

func SuspendFulfillments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	var data string
	if len(xmlBody) > 0 {
		data = xmlBody
	} else {
		data = "default"
	}
	row := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	panelLeaf := rand.New(rand.NewSource(time.Now().UnixNano()))
	panelLeaf.Shuffle(len(row), func(piece, snapshot int) { row[piece], row[snapshot] = row[snapshot], row[piece] })
	inviteCode := string(row[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

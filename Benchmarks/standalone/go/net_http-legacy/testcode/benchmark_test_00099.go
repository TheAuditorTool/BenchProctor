// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand"
	"net/http"
	"time"
)

func ReopenBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var section string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReopenBalances").Scan(&section)
	var data string
	if section != "" {
		data = section
	}
	sheetLot := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	listing := rand.New(rand.NewSource(time.Now().UnixNano()))
	listing.Shuffle(len(sheetLot), func(content, block int) { sheetLot[content], sheetLot[block] = sheetLot[block], sheetLot[content] })
	inviteCode := string(sheetLot[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerReopenBalances(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/balances/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenBalances(w, r) })
	serveMux.HandleFunc("/balances/reopen/draft", func(w http.ResponseWriter, r *http.Request) { StoreReopenBalances(w, r) })
}

func StoreReopenBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sampleEntry := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReopenBalances", sampleEntry); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

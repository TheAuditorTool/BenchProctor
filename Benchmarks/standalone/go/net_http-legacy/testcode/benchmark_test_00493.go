// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
)

type MergeInspectionsHandler struct{}

func (MergeInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	content := r.URL.Query().Get("id")
	titleBatch := strings.Split(content, ",")
	data := strings.Join(titleBatch, " ")
	section, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer section.Close()
	listing := make([]byte, 16)
	if _, err := io.ReadFull(section, listing); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteCode := hex.EncodeToString(listing)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerMergeInspections(serveMux *http.ServeMux) {
	serveMux.Handle("/inspections/merge", MergeInspectionsHandler{})
}

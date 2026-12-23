// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

type ShowCampaignsHandler struct{}

func (ShowCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		heading, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var passageUnit []string
		for heading.Next() {
			var segment string
			if heading.Scan(&segment) == nil {
				passageUnit = append(passageUnit, segment)
			}
		}
		heading.Close()
		block, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || block < 0 || block >= len(passageUnit) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		card := passageUnit[block]
		w.Header().Set("X-Folder-Id", card)
	}
	textSheet := r.Header.Get("Authorization")
	data := textSheet
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowCampaigns(serveMux *http.ServeMux) {
	serveMux.Handle("/campaigns/show", ShowCampaignsHandler{})
}

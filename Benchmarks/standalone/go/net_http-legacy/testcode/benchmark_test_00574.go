// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
)

func ShowRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var part string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ShowRosters").Scan(&part)
	var tileSheet []string
	for _, entry := range strings.Split(part, ",") {
		if entry != "" {
			tileSheet = append(tileSheet, entry)
		}
	}
	data := strings.Join(tileSheet, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowRosters(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rosters/show", func(w http.ResponseWriter, r *http.Request) { ShowRosters(w, r) })
	serveMux.HandleFunc("/rosters/show/draft", func(w http.ResponseWriter, r *http.Request) { StoreShowRosters(w, r) })
}

func StoreShowRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ShowRosters", extent); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

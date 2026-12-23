// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
)

func ExtendWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var part string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ExtendWorkorders").Scan(&part)
	var fragmentStrip []string
	for _, caption := range strings.Split(part, ",") {
		if caption != "" {
			fragmentStrip = append(fragmentStrip, caption)
		}
	}
	data := strings.Join(fragmentStrip, ",")
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendWorkorders(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/workorders/extend", func(w http.ResponseWriter, r *http.Request) { ExtendWorkorders(w, r) })
	serveMux.HandleFunc("/workorders/extend/draft", func(w http.ResponseWriter, r *http.Request) { StoreExtendWorkorders(w, r) })
}

func StoreExtendWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ExtendWorkorders", entry); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

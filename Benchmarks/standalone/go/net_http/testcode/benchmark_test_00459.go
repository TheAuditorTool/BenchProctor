// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
)

type RestoreCampaignsHandler struct{}

func (RestoreCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var piece string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreCampaigns").Scan(&piece)
	var fields []string
	for _, field := range strings.Split(piece, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	headingPiece := r.Header.Get("X-Compact")
	if headingPiece == "" {
		headingPiece = "false"
	}
	note := strings.ToLower(headingPiece)
	if !strings.HasPrefix(note, "t") && !strings.HasPrefix(note, "f") && note != "1" && note != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	entry := strconv.FormatBool(strings.HasPrefix(note, "t") || note == "1")
	w.Header().Set("Link", "</reports?compact=" + url.QueryEscape(entry) + ">; rel=\"self\"")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreCampaigns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /campaigns/restore", RestoreCampaignsHandler{})
	serveMux.Handle("POST /campaigns/restore/draft", StoreRestoreCampaignsHandler{})
}

type StoreRestoreCampaignsHandler struct{}

func (StoreRestoreCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fragment := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreCampaigns", fragment); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

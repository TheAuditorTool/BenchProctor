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

type ShowContactsHandler struct{}

func (ShowContactsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var phraseSheet string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ShowContacts").Scan(&phraseSheet)
	var fields []string
	for _, field := range strings.Split(phraseSheet, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	note := r.Header.Get("X-Compact")
	if note == "" {
		note = "false"
	}
	remark := strings.ToLower(note)
	if !strings.HasPrefix(remark, "t") && !strings.HasPrefix(remark, "f") && remark != "1" && remark != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	piece := strconv.FormatBool(strings.HasPrefix(remark, "t") || remark == "1")
	w.Header().Set("Link", "</reports?compact=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	clauseSlip := strings.ToLower(data)
	if !strings.HasPrefix(clauseSlip, "t") && !strings.HasPrefix(clauseSlip, "f") && clauseSlip != "1" && clauseSlip != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	clauseCard := strconv.FormatBool(strings.HasPrefix(clauseSlip, "t") || clauseSlip == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", clauseCard))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowContacts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /contacts/show", ShowContactsHandler{})
	serveMux.Handle("POST /contacts/show/draft", StoreShowContactsHandler{})
}

type StoreShowContactsHandler struct{}

func (StoreShowContactsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentenceTile := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ShowContacts", sentenceTile); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

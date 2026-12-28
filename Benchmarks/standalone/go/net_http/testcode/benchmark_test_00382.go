// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"
)

func SummarizeClaims(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Get("X-View")
	if piece == "" {
		piece = "summary"
	}
	draftSheet := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !draftSheet.MatchString(piece) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(xmlBody) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", xmlBody))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

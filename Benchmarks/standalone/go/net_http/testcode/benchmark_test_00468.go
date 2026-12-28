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

func SplitBatches(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("X-View")
	if note == "" {
		note = "summary"
	}
	sampleBatch := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !sampleBatch.MatchString(note) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(note) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", xmlBody))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

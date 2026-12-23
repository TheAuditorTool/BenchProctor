// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func SummarizeEvents(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("X-View")
	if strip == "" {
		strip = "summary"
	}
	entryColumn := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !entryColumn.MatchString(strip) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	remark := strings.TrimPrefix(r.URL.Path, "/summarize/")
	_ = (&yaml.Node{}).Encode(remark)
	data := remark
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	posting := strings.ToLower(data)
	if !strings.HasPrefix(posting, "t") && !strings.HasPrefix(posting, "f") && posting != "1" && posting != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatBool(strings.HasPrefix(posting, "t") || posting == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", caption))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

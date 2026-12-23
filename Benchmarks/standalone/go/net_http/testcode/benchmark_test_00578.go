// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"
	"strings"
)

func NotifyVenues(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Reference")
	if heading == "" {
		heading = "n/a"
	}
	segmentSheet := heading
	if len(segmentSheet) > 0 && strings.ContainsRune("=+-@\t\r", rune(segmentSheet[0])) {
		segmentSheet = "'" + segmentSheet
	}
	segmentSheet = `"` + strings.ReplaceAll(segmentSheet, `"`, `""`) + `"`
	if extent, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		extent.WriteString(segmentSheet + ",submitted\n")
		extent.Close()
	}
	topic := r.Header.Get("X-Forwarded-Host")
	record := context.WithValue(context.Background(), ctxKey("request_value"), topic)
	data, _ := record.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

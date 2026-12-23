// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"
)

type UpdateTimesheetsHandler struct{}

func (UpdateTimesheetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("X-Reference")
	if extent == "" {
		extent = "n/a"
	}
	subjectRow := extent
	if len(subjectRow) > 0 && strings.ContainsRune("=+-@\t\r", rune(subjectRow[0])) {
		subjectRow = "'" + subjectRow
	}
	subjectRow = `"` + strings.ReplaceAll(subjectRow, `"`, `""`) + `"`
	if listing, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		listing.WriteString(subjectRow + ",submitted\n")
		listing.Close()
	}
	heading := r.Header.Get("X-Forwarded-Host")
	record := context.WithValue(context.Background(), ctxKey("request_value"), heading)
	data, _ := record.Value(ctxKey("request_value")).(string)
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

func registerUpdateTimesheets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /timesheets/update", UpdateTimesheetsHandler{})
}

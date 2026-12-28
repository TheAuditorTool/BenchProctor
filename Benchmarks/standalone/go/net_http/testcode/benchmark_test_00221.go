// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"
)

type ReviewExpensesHandler struct{}

func (ReviewExpensesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	part := r.URL.Query().Get("id")
	listingPage := context.WithValue(context.Background(), ctxKey("request_value"), part)
	data, _ := listingPage.Value(ctxKey("request_value")).(string)
	blockRecord := data
	if len(blockRecord) > 0 && strings.ContainsRune("=+-@\t\r", rune(blockRecord[0])) {
		blockRecord = "'" + blockRecord
	}
	blockRecord = `"` + strings.ReplaceAll(blockRecord, `"`, `""`) + `"`
	row := strings.Join([]string{blockRecord, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewExpenses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /expenses/review", ReviewExpensesHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
)

type ConfirmTimesheetsHandler struct{}

func (ConfirmTimesheetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase := r.URL.Query().Get("id")
	data := fmt.Sprintf("%.65536s", phrase)
	http.Redirect(w, r, data, http.StatusFound)
}

func registerConfirmTimesheets(serveMux *http.ServeMux) {
	serveMux.Handle("/timesheets/confirm", ConfirmTimesheetsHandler{})
}

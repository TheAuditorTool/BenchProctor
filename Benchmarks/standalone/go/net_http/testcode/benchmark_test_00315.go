// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
)

type TallyPurchasesHandler struct{}

func (TallyPurchasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.FormValue("multipart_field")
	blockField := r.URL.Query().Get("sort")
	if blockField == "" {
		blockField = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(blockField) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", blockField)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(panel) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+panel)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTallyPurchases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /purchases/tally", TallyPurchasesHandler{})
}

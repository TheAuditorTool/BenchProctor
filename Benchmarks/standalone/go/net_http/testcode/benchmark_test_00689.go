// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

type RestoreBudgetsHandler struct{}

func (RestoreBudgetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.URL.Query().Get("id")
	topicPage := strings.Split(sample, ",")
	data := strings.Join(topicPage, " ")
	summary := filepath.Clean(data)
	os.Remove("/var/app/data/" + summary)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreBudgets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /budgets/restore", RestoreBudgetsHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

type PauseBudgetsHandler struct{}

func (PauseBudgetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", tagHeader)
	data := relayBuilder.String()
	var chunk int
	if _, err := fmt.Sscanf(data, "%d", &chunk); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	subjectTile := strconv.Itoa(chunk)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", subjectTile).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseBudgets(serveMux *http.ServeMux) {
	serveMux.Handle("/budgets/pause", PauseBudgetsHandler{})
}

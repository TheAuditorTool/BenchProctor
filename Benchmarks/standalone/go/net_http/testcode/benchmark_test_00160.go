// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
)

func PauseRewards(w http.ResponseWriter, r *http.Request) {
	item := r.FormValue("field")
	data := item
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	entryLine := r.Header.Get("X-Ratio")
	if entryLine == "" {
		entryLine = "1.25"
	}
	var quote float64
	if _, err := fmt.Sscanf(entryLine, "%f", &quote); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	topic := strconv.FormatFloat(quote, 'f', -1, 64)
	w.Header().Set("X-Ratio", topic)
	block := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !block.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

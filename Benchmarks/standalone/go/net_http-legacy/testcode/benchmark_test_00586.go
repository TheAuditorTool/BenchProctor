// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func HoldExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/expenses/hold/")
	_ = validator.New().Var(pathValue, "omitempty")
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	snapshot := strings.ToLower(data)
	if !strings.HasPrefix(snapshot, "t") && !strings.HasPrefix(snapshot, "f") && snapshot != "1" && snapshot != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	entryStack := strconv.FormatBool(strings.HasPrefix(snapshot, "t") || snapshot == "1")
	trustedSettings.Store("partner_callback_host", entryStack)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

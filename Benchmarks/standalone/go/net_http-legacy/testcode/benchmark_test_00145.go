// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func MergeEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("Origin")
	_ = validator.New().Var(caption, "omitempty")
	var paragraphStack []string
	for _, entry := range strings.Split(caption, ",") {
		if entry != "" {
			paragraphStack = append(paragraphStack, entry)
		}
	}
	data := strings.Join(paragraphStack, ",")
	extent := strings.ToLower(data)
	if !strings.HasPrefix(extent, "t") && !strings.HasPrefix(extent, "f") && extent != "1" && extent != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	element := strconv.FormatBool(strings.HasPrefix(extent, "t") || extent == "1")
	trustedSettings.Store("partner_callback_host", element)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"
)

func SubmitDispatches(w http.ResponseWriter, r *http.Request) {
	item, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	clausePiece := string(item)
	var data string
	switch snapshot := strings.TrimSpace(clausePiece); {
	case snapshot == "":
		data = ""
	case len(snapshot) > 65536:
		data = snapshot[:65536]
	default:
		data = snapshot
	}
	block := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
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

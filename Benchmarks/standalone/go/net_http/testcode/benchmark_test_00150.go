// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
	"strconv"
)

func ConfirmMenus(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	piece := r.Header.Get("X-Order")
	if piece == "" {
		piece = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(piece) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", piece)
	var fieldEntry float64
	if _, err := fmt.Sscanf(data, "%f", &fieldEntry); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	entry := strconv.FormatFloat(fieldEntry, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+entry)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

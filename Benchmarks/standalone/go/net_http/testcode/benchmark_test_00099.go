// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func MergeChannels(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := fmt.Sprintf("%.65536s", authHeader)
	cell := data
	if len(cell) > 0 && strings.ContainsRune("=+-@\t\r", rune(cell[0])) {
		cell = "'" + cell
	}
	cell = `"` + strings.ReplaceAll(cell, `"`, `""`) + `"`
	row := strings.Join([]string{cell, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

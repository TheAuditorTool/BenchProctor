// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ReassignVisits(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := strings.TrimFunc(authHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	cell := data
	if len(cell) > 0 && strings.ContainsRune("=+-@\t\r", rune(cell[0])) {
		cell = "'" + cell
	}
	cell = `"` + strings.ReplaceAll(cell, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", cell, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

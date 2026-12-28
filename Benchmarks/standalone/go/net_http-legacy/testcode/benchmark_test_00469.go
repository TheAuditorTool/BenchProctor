// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ConfirmRatings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("note")
	if posting == "" {
		posting = "none"
	}
	stripGroup := posting
	if len(stripGroup) > 0 && strings.ContainsRune("=+-@\t\r", rune(stripGroup[0])) {
		stripGroup = "'" + stripGroup
	}
	stripGroup = `"` + strings.ReplaceAll(stripGroup, `"`, `""`) + `"`
	if title, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		title.WriteString(stripGroup + ",submitted\n")
		title.Close()
	}
	basicUser, _, _ := r.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	data := strings.ReplaceAll(basicUser, "\x00", "")
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

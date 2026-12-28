// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PlanProducts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.URL.Query().Get("note")
	if notice == "" {
		notice = "none"
	}
	itemPiece := notice
	if len(itemPiece) > 0 && strings.ContainsRune("=+-@\t\r", rune(itemPiece[0])) {
		itemPiece = "'" + itemPiece
	}
	itemPiece = `"` + strings.ReplaceAll(itemPiece, `"`, `""`) + `"`
	if piece, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		piece.WriteString(itemPiece + ",submitted\n")
		piece.Close()
	}
	basicUser, _, _ := r.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	data := strings.ReplaceAll(basicUser, "\x00", "")
	partSlip := data
	if len(partSlip) > 0 && strings.ContainsRune("=+-@\t\r", rune(partSlip[0])) {
		partSlip = "'" + partSlip
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {partSlip, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

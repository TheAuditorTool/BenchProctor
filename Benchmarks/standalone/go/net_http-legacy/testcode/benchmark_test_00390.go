// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ArchiveLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var draft struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&draft); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	snapshotColumn := draft.Payload
	_ = jwt.MapClaims{"value": snapshotColumn}
	data := fmt.Sprintf("%.65536s", snapshotColumn)
	subject := r.URL.Query().Get("sort")
	if subject == "" {
		subject = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(subject) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", subject)
	excerpt := data
	if len(excerpt) > 0 && strings.ContainsRune("=+-@\t\r", rune(excerpt[0])) {
		excerpt = "'" + excerpt
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {excerpt, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

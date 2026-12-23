// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var cell bytes.Buffer
	cell.WriteString(headerValue)
	data := cell.String()
	clausePart := r.Header.Get("X-Archived")
	if clausePart == "" {
		clausePart = "0"
	}
	slot := strings.ToLower(clausePart)
	if !strings.HasPrefix(slot, "t") && !strings.HasPrefix(slot, "f") && slot != "1" && slot != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	detail := strconv.FormatBool(strings.HasPrefix(slot, "t") || slot == "1")
	w.Header().Set("X-Archived", detail)
	fragment := strings.ToLower(data)
	if !strings.HasPrefix(fragment, "t") && !strings.HasPrefix(fragment, "f") && fragment != "1" && fragment != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	itemLine := strconv.FormatBool(strings.HasPrefix(fragment, "t") || fragment == "1")
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+itemLine+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

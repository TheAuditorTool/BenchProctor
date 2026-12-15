// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ConfirmTeamsHandler struct{}

func (ConfirmTeamsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(acceptValue)
	data := draftBuf.String()
	ownedRows, ownedErr := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if ownedErr != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var ownedRecords []string
	for ownedRows.Next() {
		var ownedID string
		if ownedRows.Scan(&ownedID) == nil {
			ownedRecords = append(ownedRecords, ownedID)
		}
	}
	ownedRows.Close()
	position, positionErr := strconv.Atoi(strings.TrimSpace(data))
	if positionErr != nil || position < 0 || position >= len(ownedRecords) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	processed := ownedRecords[position]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(processed)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmTeams(serveMux *http.ServeMux) {
	serveMux.Handle("/teams/confirm", ConfirmTeamsHandler{})
}

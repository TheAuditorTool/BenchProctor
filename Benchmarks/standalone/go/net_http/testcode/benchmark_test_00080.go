// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"encoding/json"
	"errors"
	"net/http"
	"strings"
)

type TransferSurveysHandler struct{}

func (TransferSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	data := strings.TrimFunc(jsonValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/transfer", TransferSurveysHandler{})
}

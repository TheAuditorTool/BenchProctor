// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ResumeTrainingsHandler struct{}

func (ResumeTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": rawBody})
	var data string
	if len(rawBody) > 0 {
		data = rawBody
	} else {
		data = "default"
	}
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
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", processed).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerResumeTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/resume", ResumeTrainingsHandler{})
}

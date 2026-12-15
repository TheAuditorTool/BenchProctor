// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseClinics(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_, _ = bson.Marshal(bson.M{"value": tagHeader})
	data := acceptForm(submissionForm{payload: tagHeader, size: len(tagHeader)})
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
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerCloseClinics(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /clinics/close", func(w http.ResponseWriter, r *http.Request) { CloseClinics(w, r) })
}

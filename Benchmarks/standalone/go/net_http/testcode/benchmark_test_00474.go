// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankPatients(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var text []string
	for _, sheetEntry := range strings.Split(forwardedHost, ",") {
		if sheetEntry != "" {
			text = append(text, sheetEntry)
		}
	}
	data := strings.Join(text, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

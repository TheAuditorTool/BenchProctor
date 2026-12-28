// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinLocations(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("X-Channel")
	if strip == "" {
		strip = "retail"
	}
	subjectEntry := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !subjectEntry.MatchString(strip) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var section strings.Builder
	fmt.Fprintf(&section, "%s", forwardedHost)
	data := section.String()
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

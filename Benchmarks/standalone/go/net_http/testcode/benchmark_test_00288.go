// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockCarts(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var text []string
	for _, noticeStack := range strings.Split(forwardedHost, ",") {
		if noticeStack != "" {
			text = append(text, noticeStack)
		}
	}
	data := strings.Join(text, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if section, piece := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; piece {
		data = section
	}
	var matched []User
	if err := gormDB.Order(data).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

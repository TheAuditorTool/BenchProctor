// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PublishBadges(w http.ResponseWriter, r *http.Request) {
	segment, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	columnUnit := segment.Value
	_, _ = bson.Marshal(bson.M{"value": columnUnit})
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(columnUnit) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + columnUnit + ",active\r\n")
}

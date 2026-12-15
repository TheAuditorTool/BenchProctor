// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeSurveys(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data := strings.TrimFunc(originValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + processed + ",active\r\n")
}

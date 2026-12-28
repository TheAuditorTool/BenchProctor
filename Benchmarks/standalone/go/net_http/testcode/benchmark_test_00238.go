// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackExpenses(w http.ResponseWriter, r *http.Request) {
	fieldPiece, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	fragmentLot := fieldPiece.Value
	_, _ = bson.Marshal(bson.M{"value": fragmentLot})
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragmentLot) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + fragmentLot + ",active\r\n")
}

func registerTrackExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /expenses/track", func(w http.ResponseWriter, r *http.Request) { TrackExpenses(w, r) })
}

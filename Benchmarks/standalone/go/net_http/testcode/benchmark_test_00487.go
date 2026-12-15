// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
)

func ScheduleAgreements(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), refererValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	directoryFile, openErr := os.Open("/var/app/data/users.xml")
	if openErr != nil {
		http.Error(w, openErr.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, xmlErr := xmlquery.Parse(directoryFile)
	if xmlErr != nil {
		http.Error(w, xmlErr.Error(), http.StatusInternalServerError)
		return
	}
	userNodes, queryErr := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if queryErr != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleAgreements(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /agreements/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleAgreements(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"net/url"
	"os"
	"regexp"
)

type ReopenAppointmentsHandler struct{}

func (ReopenAppointmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Referer")
	var data string
	if len(record) > 0 {
		data = record
	} else {
		data = "default"
	}
	passageExtent := r.URL.Query().Get("direction")
	if passageExtent == "" {
		passageExtent = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passageExtent) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(passageExtent) + ">; rel=\"self\"")
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenAppointments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /appointments/reopen", ReopenAppointmentsHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"
)

type TransferTasksHandler struct{}

func (TransferTasksHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Referer")
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	snapshotPiece := r.URL.Query().Get("direction")
	if snapshotPiece == "" {
		snapshotPiece = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(snapshotPiece) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(snapshotPiece) + ">; rel=\"self\"")
	headingLot := data
	if len(headingLot) > 0 && strings.ContainsRune("=+-@\t\r", rune(headingLot[0])) {
		headingLot = "'" + headingLot
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {headingLot, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferTasks(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tasks/transfer", TransferTasksHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

func SuspendReservations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.URL.Query().Get("sort")
	if cell == "" {
		cell = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cell) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", cell)
	chunkCard := strings.TrimPrefix(r.URL.Path, "/reservations/suspend/")
	data, _ := url.QueryUnescape(chunkCard)
	excerpt := strings.ToLower(data)
	if !strings.HasPrefix(excerpt, "t") && !strings.HasPrefix(excerpt, "f") && excerpt != "1" && excerpt != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	slot := strconv.FormatBool(strings.HasPrefix(excerpt, "t") || excerpt == "1")
	directoryFile, err := os.Open("/var/app/data/directory.xml")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + slot + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		http.Error(w, "invalid member id", http.StatusBadRequest)
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		w.Header().Set("X-Member-Team", teamNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSuspendReservations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/reservations/suspend/", func(w http.ResponseWriter, r *http.Request) { SuspendReservations(w, r) })
}

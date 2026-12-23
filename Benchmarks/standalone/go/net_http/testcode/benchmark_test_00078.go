// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
)

func PriceVehicles(w http.ResponseWriter, r *http.Request) {
	piece := r.URL.Query().Get("region")
	if piece == "" {
		piece = "emea"
	}
	panelRecord := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !panelRecord.MatchString(piece) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	data := acceptForm(submissionForm{payload: cookieValue, size: len(cookieValue)})
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	directoryFile, err := os.Open("/var/app/data/users.xml")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceVehicles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vehicles/price", func(w http.ResponseWriter, r *http.Request) { PriceVehicles(w, r) })
}

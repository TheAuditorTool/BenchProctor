// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/go-playground/validator/v10"
)

func LockItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("X-Grouped")
	if field == "" {
		field = "true"
	}
	listingRow := strings.ToLower(field)
	if !strings.HasPrefix(listingRow, "t") && !strings.HasPrefix(listingRow, "f") && listingRow != "1" && listingRow != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	posting := strconv.FormatBool(strings.HasPrefix(listingRow, "t") || listingRow == "1")
	w.Header().Set("X-Grouped", posting)
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := rawBody
	if len(data) > 1048576 {
		data = data[:1048576]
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
	roleExpr, err := xpath.Compile("//user[@name='" + data + "']/role")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		w.Header().Set("X-User-Role", roleNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/itineraries/lock", func(w http.ResponseWriter, r *http.Request) { LockItineraries(w, r) })
}

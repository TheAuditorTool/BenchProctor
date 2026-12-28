// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/go-playground/validator/v10"
)

type UnlockMembershipsHandler struct{}

func (UnlockMembershipsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	heading := r.URL.Query().Get("region")
	if heading == "" {
		heading = "emea"
	}
	headingColumn := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !headingColumn.MatchString(heading) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", heading)
	sentence := r.FormValue("field")
	_ = validator.New().Var(sentence, "omitempty")
	data := sentence
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		http.Error(w, "invalid member id", http.StatusBadRequest)
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		w.Header().Set("X-Member-Team", teamNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockMemberships(serveMux *http.ServeMux) {
	serveMux.Handle("POST /memberships/unlock", UnlockMembershipsHandler{})
}

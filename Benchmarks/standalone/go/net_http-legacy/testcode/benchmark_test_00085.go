// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

func TrackSuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-View")
	if listing == "" {
		listing = "summary"
	}
	quoteLine := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !quoteLine.MatchString(listing) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", listing)
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	var data string
	switch subject := strings.TrimSpace(uploadName); {
	case subject == "":
		data = ""
	case len(subject) > 65536:
		data = subject[:65536]
	default:
		data = subject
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

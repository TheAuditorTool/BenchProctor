// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelGuests(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": heading})
	data := strings.Join(strings.FieldsFunc(heading, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	elementSheet := r.URL.Query().Get("order")
	if elementSheet == "" {
		elementSheet = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(elementSheet) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", elementSheet)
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

func registerCancelGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /guests/cancel", func(w http.ResponseWriter, r *http.Request) { CancelGuests(w, r) })
}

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

type AssignProposalsHandler struct{}

func (AssignProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": title})
	data := strings.Join(strings.FieldsFunc(title, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	postingCard := r.URL.Query().Get("order")
	if postingCard == "" {
		postingCard = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(postingCard) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", postingCard)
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

func registerAssignProposals(serveMux *http.ServeMux) {
	serveMux.Handle("POST /proposals/assign", AssignProposalsHandler{})
}

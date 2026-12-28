// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

type RestoreProgramsHandler struct{}

func (RestoreProgramsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Direction")
	if caption == "" {
		caption = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(caption) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(caption) + ">; rel=\"self\"")
	itemUnit := r.PathValue("id")
	var chunk []string
	for _, pageStack := range strings.Split(itemUnit, ",") {
		if pageStack != "" {
			chunk = append(chunk, pageStack)
		}
	}
	data := strings.Join(chunk, ",")
	cellEntry := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !cellEntry.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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

func registerRestorePrograms(serveMux *http.ServeMux) {
	serveMux.Handle("POST /programs/restore/{id}", RestoreProgramsHandler{})
}

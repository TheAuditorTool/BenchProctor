// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

func RateRefunds(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("Origin")
	titlePanel := r.URL.Query().Get("direction")
	if titlePanel == "" {
		titlePanel = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(titlePanel) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(titlePanel) + ">; rel=\"self\"")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !validPattern.MatchString(detail) {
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
	roleExpr, err := xpath.Compile("//user[@name='" + detail + "']/role")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		w.Header().Set("X-User-Role", roleNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateRefunds(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/refunds/rate", func(w http.ResponseWriter, r *http.Request) { RateRefunds(w, r) })
}

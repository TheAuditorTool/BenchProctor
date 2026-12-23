// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/golang-jwt/jwt/v5"
)

type LockCategoriesHandler struct{}

func (LockCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("threshold")
	if posting == "" {
		posting = "0.5"
	}
	var partTile float64
	if _, err := fmt.Sscanf(posting, "%f", &partTile); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	cell := strconv.FormatFloat(partTile, 'f', -1, 64)
	w.Header().Set("Link", "</reports?threshold=" + url.QueryEscape(cell) + ">; rel=\"self\"")
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(headerValue)[1]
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

func registerLockCategories(serveMux *http.ServeMux) {
	serveMux.Handle("/categories/lock", LockCategoriesHandler{})
}

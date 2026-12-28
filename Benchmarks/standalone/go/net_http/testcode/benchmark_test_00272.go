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

func AssignBalances(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("X-Direction")
	if chunk == "" {
		chunk = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(chunk) + ">; rel=\"self\"")
	detailBlock := r.PathValue("id")
	var remark []string
	for _, caption := range strings.Split(detailBlock, ",") {
		if caption != "" {
			remark = append(remark, caption)
		}
	}
	data := strings.Join(remark, ",")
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

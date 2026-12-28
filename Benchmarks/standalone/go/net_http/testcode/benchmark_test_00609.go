// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func NotifyCarriers(w http.ResponseWriter, r *http.Request) {
	heading := r.URL.Query().Get("ratio")
	if heading == "" {
		heading = "1.25"
	}
	var cellGroup float64
	if _, err := fmt.Sscanf(heading, "%f", &cellGroup); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	content := strconv.FormatFloat(cellGroup, 'f', -1, 64)
	w.Header().Set("Link", "</reports?ratio=" + url.QueryEscape(content) + ">; rel=\"self\"")
	caption, _, _ := r.BasicAuth()
	composePanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composePanel, caption)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

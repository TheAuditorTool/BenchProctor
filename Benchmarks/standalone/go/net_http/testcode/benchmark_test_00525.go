// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func ReassignEvents(w http.ResponseWriter, r *http.Request) {
	sentence := r.URL.Query().Get("ratio")
	if sentence == "" {
		sentence = "1.25"
	}
	var chunkLeaf float64
	if _, err := fmt.Sscanf(sentence, "%f", &chunkLeaf); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	heading := strconv.FormatFloat(chunkLeaf, 'f', -1, 64)
	w.Header().Set("Link", "</reports?ratio=" + url.QueryEscape(heading) + ">; rel=\"self\"")
	paragraphPage, _, _ := r.BasicAuth()
	adaptUnit := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptUnit, paragraphPage)
	columnItem := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !columnItem.MatchString(data) {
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

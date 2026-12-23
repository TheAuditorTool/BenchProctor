// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type RankFleetsHandler struct{}

func (RankFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	piece := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(piece)
	data := strings.Join(strings.FieldsFunc(piece, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cellCard := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !cellCard.MatchString(data) {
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

func registerRankFleets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fleets/rank", RankFleetsHandler{})
}

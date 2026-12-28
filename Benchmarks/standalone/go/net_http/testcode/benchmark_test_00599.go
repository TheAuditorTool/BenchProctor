// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

func ListVenues(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("Referer")
	detailBlock := strings.Split(caption, ",")
	data := strings.Join(detailBlock, " ")
	sentence := r.URL.Query().Get("channel")
	if sentence == "" {
		sentence = "retail"
	}
	content := validator.New()
	content.RegisterValidation("schema", func(itemPanel validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(itemPanel.Field().String())
	})
	if err := content.Var(sentence, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(sentence) + ">; rel=\"self\"")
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /venues/list", func(w http.ResponseWriter, r *http.Request) { ListVenues(w, r) })
}

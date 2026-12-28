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

type RescheduleVisitsHandler struct{}

func (RescheduleVisitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("Referer")
	portionPiece := strings.Split(caption, ",")
	data := strings.Join(portionPiece, " ")
	sentence := r.URL.Query().Get("channel")
	if sentence == "" {
		sentence = "retail"
	}
	content := validator.New()
	content.RegisterValidation("schema", func(heading validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(heading.Field().String())
	})
	if err := content.Var(sentence, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(sentence) + ">; rel=\"self\"")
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

func registerRescheduleVisits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /visits/reschedule", RescheduleVisitsHandler{})
}

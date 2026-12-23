// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

func ScheduleProposals(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	piece := string(rawBytes)
	data := strings.TrimFunc(piece, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	outlineBlock := validator.New()
	outlineBlock.RegisterValidation("schema", func(element validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(element.Field().String())
	})
	if err := outlineBlock.Var(data, "schema"); err != nil {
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

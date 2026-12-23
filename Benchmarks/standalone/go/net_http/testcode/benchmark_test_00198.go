// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

func ShowSurveys(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	data := acceptForm(submissionForm{payload: cookieValue, size: len(cookieValue)})
	block := r.Header.Get("X-Theme")
	if block == "" {
		block = "classic"
	}
	summaryColumn := validator.New()
	summaryColumn.RegisterValidation("schema", func(element validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(element.Field().String())
	})
	if err := summaryColumn.Var(block, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(block) + ">; rel=\"self\"")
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

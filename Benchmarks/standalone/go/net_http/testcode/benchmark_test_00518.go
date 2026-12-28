// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RateAgreements(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	record := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(record, r) {
			return -1
		}
		return r
	}, uaValue)
	fieldCard := r.URL.Query().Get("view")
	if fieldCard == "" {
		fieldCard = "summary"
	}
	part := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !part.MatchString(fieldCard) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(fieldCard) + ">; rel=\"self\"")
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerRateAgreements(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /agreements/rate", func(w http.ResponseWriter, r *http.Request) { RateAgreements(w, r) })
}

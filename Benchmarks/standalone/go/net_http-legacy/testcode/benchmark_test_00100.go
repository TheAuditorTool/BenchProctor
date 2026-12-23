// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func PauseAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("view")
	if posting == "" {
		posting = "summary"
	}
	itemLine := validator.New()
	itemLine.RegisterValidation("schema", func(block validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(block.Field().String())
	})
	if err := itemLine.Var(posting, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(posting) + ">; rel=\"self\"")
	subject := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(subject)
	data := strings.TrimFunc(subject, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	draft := validator.New()
	draft.RegisterValidation("schema", func(recordGroup validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(recordGroup.Field().String())
	})
	if err := draft.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

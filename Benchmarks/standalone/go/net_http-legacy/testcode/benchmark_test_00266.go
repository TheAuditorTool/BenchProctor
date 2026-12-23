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

func RankRefunds(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.URL.Query().Get("view")
	if strip == "" {
		strip = "summary"
	}
	cardField := validator.New()
	cardField.RegisterValidation("schema", func(draft validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(draft.Field().String())
	})
	if err := cardField.Var(strip, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	excerpt := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(excerpt)
	data := strings.TrimFunc(excerpt, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

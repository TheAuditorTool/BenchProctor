// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func PinPrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	note := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(note)
	data := note
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	outlineEntry := validator.New()
	outlineEntry.RegisterValidation("schema", func(detail validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(detail.Field().String())
	})
	if err := outlineEntry.Var(data, "schema"); err != nil {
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

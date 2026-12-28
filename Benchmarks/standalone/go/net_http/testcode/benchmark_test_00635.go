// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ResumeKits(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	posting := r.URL.Query().Get("region")
	if posting == "" {
		posting = "emea"
	}
	sentencePart := validator.New()
	sentencePart.RegisterValidation("schema", func(remark validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(remark.Field().String())
	})
	if err := sentencePart.Var(posting, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Region", posting)
	fragment := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !fragment.MatchString(pathValue) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+pathValue)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

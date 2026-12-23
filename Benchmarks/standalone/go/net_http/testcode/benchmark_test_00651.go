// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UpdateExpenses(w http.ResponseWriter, r *http.Request) {
	part := r.FormValue("field")
	_ = validator.New().Var(part, "omitempty")
	adaptSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptSheet, part)
	chunkUnit := validator.New()
	chunkUnit.RegisterValidation("schema", func(draft validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(draft.Field().String())
	})
	if err := chunkUnit.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerUpdateExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /expenses/update", func(w http.ResponseWriter, r *http.Request) { UpdateExpenses(w, r) })
}

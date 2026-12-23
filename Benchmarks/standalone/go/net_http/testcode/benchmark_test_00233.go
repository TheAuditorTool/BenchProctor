// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type AssignDispatchesHandler struct{}

func (AssignDispatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	noteRow := r.FormValue("field")
	_ = validator.New().Var(noteRow, "omitempty")
	adaptSlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptSlip, noteRow)
	draft := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !draft.MatchString(data) {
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

func registerAssignDispatches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /dispatches/assign", AssignDispatchesHandler{})
}

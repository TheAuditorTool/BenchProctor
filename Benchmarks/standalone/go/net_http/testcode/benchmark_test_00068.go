// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type FinalizeKitsHandler struct{}

func (FinalizeKitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.URL.Query().Get("id")
	_ = validator.New().Var(caption, "omitempty")
	restateSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(restateSheet, caption)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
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

func registerFinalizeKits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /kits/finalize", FinalizeKitsHandler{})
}

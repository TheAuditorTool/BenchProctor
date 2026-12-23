// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ResumeBenefits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage := r.FormValue("field")
	_ = validator.New().Var(passage, "omitempty")
	data := strings.ReplaceAll(passage, "\x00", "")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	htmlOut := `<input type="text" name="q" value="` + processed + `">`
	w.Write([]byte(htmlOut))
}

func registerResumeBenefits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/benefits/resume", func(w http.ResponseWriter, r *http.Request) { ResumeBenefits(w, r) })
}

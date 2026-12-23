// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"regexp"
	texttemplate "text/template"

	"github.com/go-playground/validator/v10"
)

type PrioritizeVouchersHandler struct{}

func (PrioritizeVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.FormValue("field")
	_ = validator.New().Var(panel, "omitempty")
	data := fmt.Sprintf("%.65536s", panel)
	titleStrip := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !titleStrip.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerPrioritizeVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/prioritize", PrioritizeVouchersHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReconcileQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data := strings.TrimFunc(forwardedHost, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + processed + ",active\r\n")
}

func registerReconcileQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/quotes/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileQuotes(w, r) })
}

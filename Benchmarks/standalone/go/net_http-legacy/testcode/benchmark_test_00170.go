// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type SuspendClaimsHandler struct{}

func (SuspendClaimsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.FormValue("multipart_field")
	_ = validator.New().Var(card, "omitempty")
	var extentRow []string
	for _, field := range strings.Split(card, ",") {
		if field != "" {
			extentRow = append(extentRow, field)
		}
	}
	data := strings.Join(extentRow, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerSuspendClaims(serveMux *http.ServeMux) {
	serveMux.Handle("/claims/suspend", SuspendClaimsHandler{})
}

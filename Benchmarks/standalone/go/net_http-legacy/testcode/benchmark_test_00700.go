// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ApproveTrainings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := hostValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", processed, sessionCookie.Value)
	}
}

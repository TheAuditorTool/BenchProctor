// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SuspendPositions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleCard := string(sheet)
	data := strings.Join(strings.FieldsFunc(sampleCard, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	chunk := validator.New()
	chunk.RegisterValidation("schema", func(snapshot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(snapshot.Field().String())
	})
	if err := chunk.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

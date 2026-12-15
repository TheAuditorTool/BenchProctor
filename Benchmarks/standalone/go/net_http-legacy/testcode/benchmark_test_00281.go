// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateForecasts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", multipartValue)
	data := relayBuilder.String()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerCreateForecasts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/forecasts/create", func(w http.ResponseWriter, r *http.Request) { CreateForecasts(w, r) })
}

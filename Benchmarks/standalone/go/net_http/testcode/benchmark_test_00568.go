// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TrackDeliveries(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := pathValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}

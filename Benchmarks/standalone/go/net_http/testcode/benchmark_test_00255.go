// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func CreateInstallments(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = validator.New().Var(pathValue, "omitempty")
	http.Redirect(w, r, pathValue, http.StatusFound)
}

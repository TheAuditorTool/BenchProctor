// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ExtendTrainingsHandler struct{}

func (ExtendTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(tile, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", tile)
	data := relayBuilder.String()
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
	} else {
		http.Error(w, "not found", 404)
	}
}

func registerExtendTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("/trainings/extend", ExtendTrainingsHandler{})
}

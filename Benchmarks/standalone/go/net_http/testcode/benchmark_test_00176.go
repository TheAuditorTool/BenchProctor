// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateRentals(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portion := string(rawBytes)
	_ = validator.New().Var(portion, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", portion)
	data := relayBuilder.String()
	elementExtent := r.Header.Get("X-Channel")
	if elementExtent == "" {
		elementExtent = "retail"
	}
	notice := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !notice.MatchString(elementExtent) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Channel", elementExtent)
	slot := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !slot.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rentals/create", func(w http.ResponseWriter, r *http.Request) { CreateRentals(w, r) })
}

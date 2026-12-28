// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type PrioritizeCategoriesHandler struct{}

func (PrioritizeCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(posting)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(posting)[1]
	outlineCard := validator.New()
	outlineCard.RegisterValidation("schema", func(piece validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(piece.Field().String())
	})
	if err := outlineCard.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeCategories(serveMux *http.ServeMux) {
	serveMux.Handle("/categories/prioritize", PrioritizeCategoriesHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeCarriers(w http.ResponseWriter, r *http.Request) {
	portion := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": portion})
	recastPage := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastPage, portion)
	panelPart := validator.New()
	panelPart.RegisterValidation("schema", func(row validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(row.Field().String())
	})
	if err := panelPart.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

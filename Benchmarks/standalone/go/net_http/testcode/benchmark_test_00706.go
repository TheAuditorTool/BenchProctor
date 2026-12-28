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

func MergeClinics(w http.ResponseWriter, r *http.Request) {
	posting := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": posting})
	var fields []string
	for _, field := range strings.Split(posting, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	phraseSheet := validator.New()
	phraseSheet.RegisterValidation("schema", func(piece validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(piece.Field().String())
	})
	if err := phraseSheet.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

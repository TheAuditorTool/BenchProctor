// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdateRosters(w http.ResponseWriter, r *http.Request) {
	paragraph := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": paragraph})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(paragraph)[1]
	tilePart := validator.New()
	tilePart.RegisterValidation("schema", func(notice validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(notice.Field().String())
	})
	if err := tilePart.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

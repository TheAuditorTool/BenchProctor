// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldPrescriptions(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var data string
	if userID != "" {
		data = userID
	}
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	log.Printf("User action: %s", processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldPrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prescriptions/hold", func(w http.ResponseWriter, r *http.Request) { HoldPrescriptions(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReschedulePlansHandler struct{}

func (ReschedulePlansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	detail := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": detail})
	var phraseField map[string]interface{}
	json.Unmarshal([]byte(detail), &phraseField)
	data, _ := phraseField["value"].(string)
	phrase := r.Header.Get("X-Theme")
	if phrase == "" {
		phrase = "classic"
	}
	record := validator.New()
	record.RegisterValidation("schema", func(listing validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(listing.Field().String())
	})
	if err := record.Var(phrase, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", phrase)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReschedulePlans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /plans/reschedule", ReschedulePlansHandler{})
}

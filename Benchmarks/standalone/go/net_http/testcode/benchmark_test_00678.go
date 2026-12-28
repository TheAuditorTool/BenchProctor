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

func CancelItineraries(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	record := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": record})
	var segmentExtent map[string]interface{}
	json.Unmarshal([]byte(record), &segmentExtent)
	data, _ := segmentExtent["value"].(string)
	sentence := r.Header.Get("X-Theme")
	if sentence == "" {
		sentence = "classic"
	}
	itemPage := validator.New()
	itemPage.RegisterValidation("schema", func(cardSlip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(cardSlip.Field().String())
	})
	if err := itemPage.Var(sentence, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", sentence)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

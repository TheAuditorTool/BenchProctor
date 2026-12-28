// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ActivatePrescriptionsHandler struct{}

func (ActivatePrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sentence := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": sentence})
	data := strings.TrimFunc(sentence, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	pageLot := validator.New()
	pageLot.RegisterValidation("schema", func(phraseRecord validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(phraseRecord.Field().String())
	})
	if err := pageLot.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivatePrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prescriptions/activate", ActivatePrescriptionsHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type ApprovePledgesHandler struct{}

func (ApprovePledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("User-Agent")
	_ = validator.New().Var(sample, "omitempty")
	var chunkPanel bytes.Buffer
	chunkPanel.WriteString(sample)
	data := chunkPanel.String()
	listing := validator.New()
	listing.RegisterValidation("schema", func(topic validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(topic.Field().String())
	})
	if err := listing.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApprovePledges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pledges/approve", ApprovePledgesHandler{})
}

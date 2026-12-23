// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/csv"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func SubmitProducts(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("User-Agent")
	_ = validator.New().Var(sample, "omitempty")
	var fragmentLot bytes.Buffer
	fragmentLot.WriteString(sample)
	data := fragmentLot.String()
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitProducts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /products/submit", func(w http.ResponseWriter, r *http.Request) { SubmitProducts(w, r) })
}

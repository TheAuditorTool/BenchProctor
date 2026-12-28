// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func ActivateRegistrations(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	var data string
	if len(uaValue) > 0 {
		data = uaValue
	} else {
		data = "default"
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateRegistrations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /registrations/activate", func(w http.ResponseWriter, r *http.Request) { ActivateRegistrations(w, r) })
}

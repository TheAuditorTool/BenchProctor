// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type DuplicateVehiclesHandler struct{}

func (DuplicateVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segmentPage := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": segmentPage}
	data, _ := strings.CutPrefix(segmentPage, "\ufeff")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("/vehicles/duplicate", DuplicateVehiclesHandler{})
}

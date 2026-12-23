// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type RestoreSuppliersHandler struct{}

func (RestoreSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.URL.Query().Get("locale")
	if block == "" {
		block = "en_US"
	}
	rowPiece := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !rowPiece.MatchString(block) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Locale", block)
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := fmt.Sprintf("%.65536s", uaValue)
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

func registerRestoreSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("/suppliers/restore", RestoreSuppliersHandler{})
}

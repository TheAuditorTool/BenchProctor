// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func PrioritizeDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	subjectSlip := card.Value
	_ = jwt.MapClaims{"value": subjectSlip}
	splitFields := strings.Split(subjectSlip, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	content := r.Header.Get("X-Order")
	if content == "" {
		content = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(content) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", content)
	piece := validator.New()
	piece.RegisterValidation("schema", func(blockLeaf validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(blockLeaf.Field().String())
	})
	if err := piece.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/drivers/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizeDrivers(w, r) })
}

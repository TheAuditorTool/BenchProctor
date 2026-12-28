// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type AssignUnitsHandler struct{}

func (AssignUnitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	content := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(content, r) {
			return -1
		}
		return r
	}, basicUser)
	itemLine := r.Header.Get("X-Locale")
	if itemLine == "" {
		itemLine = "en_US"
	}
	posting := validator.New()
	posting.RegisterValidation("schema", func(blockPage validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(blockPage.Field().String())
	})
	if err := posting.Var(itemLine, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request locale=%s", itemLine)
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

func registerAssignUnits(serveMux *http.ServeMux) {
	serveMux.Handle("/units/assign", AssignUnitsHandler{})
}

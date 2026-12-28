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

func CancelReceipts(w http.ResponseWriter, r *http.Request) {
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
	detailPanel := r.Header.Get("X-Locale")
	if detailPanel == "" {
		detailPanel = "en_US"
	}
	card := validator.New()
	card.RegisterValidation("schema", func(posting validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(posting.Field().String())
	})
	if err := card.Var(detailPanel, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request locale=%s", detailPanel)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

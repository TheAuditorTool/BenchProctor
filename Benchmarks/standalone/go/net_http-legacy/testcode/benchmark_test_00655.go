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
)

func ReopenPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.Header.Get("X-Order")
	if excerpt == "" {
		excerpt = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(excerpt) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", excerpt)
	headingStrip := r.Header.Get("Accept")
	_ = validator.New().Var(headingStrip, "omitempty")
	var draft []string
	for _, subject := range strings.Split(headingStrip, ",") {
		if subject != "" {
			draft = append(draft, subject)
		}
	}
	data := strings.Join(draft, ",")
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenPortfolios(w, r) })
}

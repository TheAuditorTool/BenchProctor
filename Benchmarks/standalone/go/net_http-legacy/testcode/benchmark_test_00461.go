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

func ReviewMilestones(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draft := r.Header.Get("X-Order")
	if draft == "" {
		draft = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(draft) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", draft)
	listingLot := r.Header.Get("Accept")
	_ = validator.New().Var(listingLot, "omitempty")
	var posting []string
	for _, block := range strings.Split(listingLot, ",") {
		if block != "" {
			posting = append(posting, block)
		}
	}
	data := strings.Join(posting, ",")
	textStrip := data
	if len(textStrip) > 0 && strings.ContainsRune("=+-@\t\r", rune(textStrip[0])) {
		textStrip = "'" + textStrip
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{textStrip, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewMilestones(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/milestones/review", func(w http.ResponseWriter, r *http.Request) { ReviewMilestones(w, r) })
}

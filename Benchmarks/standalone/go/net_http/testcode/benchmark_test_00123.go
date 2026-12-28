// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type DetailRefundsHandler struct{}

func (DetailRefundsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	partRow := string(rawBytes)
	_ = validator.New().Var(partRow, "omitempty")
	pageColumn := r.URL.Query().Get("referral")
	if pageColumn == "" {
		pageColumn = "none"
	}
	summarySlip := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(pageColumn, "****")
	log.Printf("request referral=%s", summarySlip)
	partCard := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(partRow, "****")
	log.Printf("User action: %s", partCard)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailRefunds(serveMux *http.ServeMux) {
	serveMux.Handle("POST /refunds/detail", DetailRefundsHandler{})
}

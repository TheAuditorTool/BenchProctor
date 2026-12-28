// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func CreateBids(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	posting := string(rawBytes)
	_ = validator.New().Var(posting, "omitempty")
	outlineItem := r.URL.Query().Get("referral")
	if outlineItem == "" {
		outlineItem = "none"
	}
	remark := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(outlineItem, "****")
	log.Printf("request referral=%s", remark)
	log.Printf("User action: %s", posting)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

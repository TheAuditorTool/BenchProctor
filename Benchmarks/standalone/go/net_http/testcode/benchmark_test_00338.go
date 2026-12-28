// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UnlockClinics(w http.ResponseWriter, r *http.Request) {
	summary := r.URL.Query().Get("archived")
	if summary == "" {
		summary = "0"
	}
	sectionBatch := strings.ToLower(summary)
	if !strings.HasPrefix(sectionBatch, "t") && !strings.HasPrefix(sectionBatch, "f") && sectionBatch != "1" && sectionBatch != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	row := strconv.FormatBool(strings.HasPrefix(sectionBatch, "t") || sectionBatch == "1")
	log.Printf("request archived=%s", row)
	caption := r.Header.Get("User-Agent")
	_ = validator.New().Var(caption, "omitempty")
	record := strings.Split(caption, ",")
	data := strings.Join(record, " ")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockClinics(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /clinics/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockClinics(w, r) })
}

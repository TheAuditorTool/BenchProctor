// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type CancelTripsHandler struct{}

func (CancelTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.URL.Query().Get("archived")
	if memo == "" {
		memo = "0"
	}
	noticeColumn := strings.ToLower(memo)
	if !strings.HasPrefix(noticeColumn, "t") && !strings.HasPrefix(noticeColumn, "f") && noticeColumn != "1" && noticeColumn != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	record := strconv.FormatBool(strings.HasPrefix(noticeColumn, "t") || noticeColumn == "1")
	log.Printf("request archived=%s", record)
	sentence := r.Header.Get("User-Agent")
	_ = validator.New().Var(sentence, "omitempty")
	stripExtent := strings.Split(sentence, ",")
	data := strings.Join(stripExtent, " ")
	sectionPage := strings.ToLower(data)
	if !strings.HasPrefix(sectionPage, "t") && !strings.HasPrefix(sectionPage, "f") && sectionPage != "1" && sectionPage != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	chunkBatch := strconv.FormatBool(strings.HasPrefix(sectionPage, "t") || sectionPage == "1")
	trustedSettings.Store("partner_callback_host", chunkBatch)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelTrips(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trips/cancel", CancelTripsHandler{})
}

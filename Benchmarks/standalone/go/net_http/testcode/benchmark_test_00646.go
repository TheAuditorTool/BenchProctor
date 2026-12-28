// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type TrackFacilitiesHandler struct{}

func (TrackFacilitiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.URL.Query().Get("region")
	if memo == "" {
		memo = "emea"
	}
	noticeColumn := validator.New()
	noticeColumn.RegisterValidation("schema", func(note validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(note.Field().String())
	})
	if err := noticeColumn.Var(memo, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", memo)
	_, summary, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	summaryPart := summary.Filename
	_ = validator.New().Var(summaryPart, "omitempty")
	var data string
	if summaryPart != "" {
		data = summaryPart
	}
	clausePiece := validator.New()
	clausePiece.RegisterValidation("schema", func(listingPanel validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(listingPanel.Field().String())
	})
	if err := clausePiece.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerTrackFacilities(serveMux *http.ServeMux) {
	serveMux.Handle("POST /facilities/track", TrackFacilitiesHandler{})
}

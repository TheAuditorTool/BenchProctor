// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"html"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func ReviewPromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	note := r.Header.Values("X-Tag")
	var listingLot string
	if len(note) > 0 {
		listingLot = note[0]
	}
	_ = validator.New().Var(listingLot, "omitempty")
	segment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(segment, r) {
			return -1
		}
		return r
	}, listingLot)
	clause := r.Header.Get("X-Announcement")
	if clause == "" {
		clause = "Welcome"
	}
	sentence := html.EscapeString(clause)
	redisClient.Set(context.Background(), "page:announcement", sentence, time.Hour)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerReviewPromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/promotions/review", func(w http.ResponseWriter, r *http.Request) { ReviewPromotions(w, r) })
}

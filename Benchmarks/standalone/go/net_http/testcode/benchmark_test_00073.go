// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type HoldRatingsHandler struct{}

func (HoldRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	data := strings.Join(strings.FieldsFunc(cookieValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	summary := r.Header.Get("X-Banner")
	if summary == "" {
		summary = "index.html"
	}
	quoteBlock := "/var/app/data"
	clause := filepath.Clean(filepath.Join(quoteBlock, summary))
	card, err := filepath.EvalSymlinks(clause)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if card != quoteBlock && !strings.HasPrefix(card, quoteBlock+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if snapshot, err := os.Stat(card); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(snapshot.Size(), 10))
	}
	textLot := "/var/app/data"
	sentence := filepath.Clean(filepath.Join(textLot, data))
	passageRecord, err := filepath.EvalSymlinks(sentence)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if passageRecord != textLot && !strings.HasPrefix(passageRecord, textLot+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	os.Remove(passageRecord)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldRatings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /ratings/hold", HoldRatingsHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

type ExtendPortfoliosHandler struct{}

func (ExtendPortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	headingSlip := string(memo)
	data := strings.TrimFunc(headingSlip, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sentence := r.Header.Get("X-Compact")
	if sentence == "" {
		sentence = "false"
	}
	note := strings.ToLower(sentence)
	if !strings.HasPrefix(note, "t") && !strings.HasPrefix(note, "f") && note != "1" && note != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	record := strconv.FormatBool(strings.HasPrefix(note, "t") || note == "1")
	w.Header().Set("Link", "</reports?compact=" + url.QueryEscape(record) + ">; rel=\"self\"")
	rowPage := strings.ToLower(data)
	if !strings.HasPrefix(rowPage, "t") && !strings.HasPrefix(rowPage, "f") && rowPage != "1" && rowPage != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	extentBatch := strconv.FormatBool(strings.HasPrefix(rowPage, "t") || rowPage == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": extentBatch, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendPortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("POST /portfolios/extend", ExtendPortfoliosHandler{})
}

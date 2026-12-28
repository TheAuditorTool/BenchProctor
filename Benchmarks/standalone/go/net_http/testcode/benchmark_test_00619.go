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

type RestoreCollectionsHandler struct{}

func (RestoreCollectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	headingTile := string(record)
	data := strings.TrimFunc(headingTile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sentence := r.Header.Get("X-Compact")
	if sentence == "" {
		sentence = "false"
	}
	note := strings.ToLower(sentence)
	if !strings.HasPrefix(note, "t") && !strings.HasPrefix(note, "f") && note != "1" && note != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	memo := strconv.FormatBool(strings.HasPrefix(note, "t") || note == "1")
	w.Header().Set("Link", "</reports?compact=" + url.QueryEscape(memo) + ">; rel=\"self\"")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreCollections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /collections/restore", RestoreCollectionsHandler{})
}

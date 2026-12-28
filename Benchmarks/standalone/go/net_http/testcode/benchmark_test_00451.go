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

type HoldLessonsHandler struct{}

func (HoldLessonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	excerpt := r.Header.Get("X-Template")
	if excerpt == "" {
		excerpt = "readme.md"
	}
	excerptPart := "/var/app/data"
	card := filepath.Clean(filepath.Join(excerptPart, excerpt))
	if card != excerptPart && !strings.HasPrefix(card, excerptPart+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if slotLeaf, err := os.Stat(card); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(slotLeaf.Size(), 10))
	}
	noticeStack := filepath.Join("/var/app/data", filepath.Base(cookieValue))
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, noticeStack); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldLessons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /lessons/hold", HoldLessonsHandler{})
}

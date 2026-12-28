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

func RankTimesheets(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	data := strings.Join(strings.FieldsFunc(cookieValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	snapshot := r.Header.Get("X-Banner")
	if snapshot == "" {
		snapshot = "index.html"
	}
	sampleBlock := "/var/app/data"
	card := filepath.Clean(filepath.Join(sampleBlock, snapshot))
	summary, err := filepath.EvalSymlinks(card)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if summary != sampleBlock && !strings.HasPrefix(summary, sampleBlock+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if sample, err := os.Stat(summary); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(sample.Size(), 10))
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

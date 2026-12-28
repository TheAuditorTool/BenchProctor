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

func NotifyParcels(w http.ResponseWriter, r *http.Request) {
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
	slotBlock := "/var/app/data"
	clause := filepath.Clean(filepath.Join(slotBlock, excerpt))
	if clause != slotBlock && !strings.HasPrefix(clause, slotBlock+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if summary, err := os.Stat(clause); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(summary.Size(), 10))
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + cookieValue); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

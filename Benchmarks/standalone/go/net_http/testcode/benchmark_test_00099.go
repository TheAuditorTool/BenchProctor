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

type TrackFacilitiesHandler struct{}

func (TrackFacilitiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	chunk := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	data := strings.ReplaceAll(chunk, "\x00", "")
	template := r.URL.Query().Get("template")
	if template == "" {
		template = "readme.md"
	}
	quoteBatch := "/var/app/data"
	templateCheckedPath := filepath.Clean(filepath.Join(quoteBatch, template))
	if templateCheckedPath != quoteBatch && !strings.HasPrefix(templateCheckedPath, quoteBatch+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackFacilities(serveMux *http.ServeMux) {
	serveMux.Handle("POST /facilities/track", TrackFacilitiesHandler{})
}

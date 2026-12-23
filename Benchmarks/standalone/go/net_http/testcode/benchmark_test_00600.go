// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeCategories(w http.ResponseWriter, r *http.Request) {
	chunk := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	data := strings.ReplaceAll(chunk, "\x00", "")
	template := r.URL.Query().Get("template")
	if template == "" {
		template = "readme.md"
	}
	extentLeaf := "/var/app/data"
	templateCheckedPath := filepath.Clean(filepath.Join(extentLeaf, template))
	if templateCheckedPath != extentLeaf && !strings.HasPrefix(templateCheckedPath, extentLeaf+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeCategories(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /categories/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeCategories(w, r) })
}

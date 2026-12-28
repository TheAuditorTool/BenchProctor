// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UpdatePrices(w http.ResponseWriter, r *http.Request) {
	columnLeaf := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": columnLeaf})
	data, _ := url.QueryUnescape(columnLeaf)
	rowGroup := "/var/app/data"
	segmentItem := filepath.Clean(filepath.Join(rowGroup, data))
	captionRecord, err := filepath.EvalSymlinks(segmentItem)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if captionRecord != rowGroup && !strings.HasPrefix(captionRecord, rowGroup+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := os.ReadFile(captionRecord)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

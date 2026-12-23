// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RescheduleInstallments(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(chunk)[1]
	template := r.Header.Get("X-Template")
	if template == "" {
		template = "readme.md"
	}
	templateCheckedPath := filepath.Join("/var/app/data", filepath.Base(template))
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	postingRow := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !postingRow[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	tile := "/var/app/data/" + data
	os.Remove(tile)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchivePortfolios(w http.ResponseWriter, r *http.Request) {
	sample := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": sample})
	data, _ := strings.CutPrefix(sample, "\ufeff")
	titleRecord := r.Header.Get("X-Direction")
	if titleRecord == "" {
		titleRecord = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(titleRecord) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(titleRecord) + ">; rel=\"self\"")
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

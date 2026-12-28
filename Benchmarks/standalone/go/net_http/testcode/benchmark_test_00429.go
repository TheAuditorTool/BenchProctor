// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendDepartments(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("X-Channel")
	if remark == "" {
		remark = "retail"
	}
	postingCard := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !postingCard.MatchString(remark) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(remark) + ">; rel=\"self\"")
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var section strings.Builder
	fmt.Fprintf(&section, "%s", forwardedHost)
	data := section.String()
	var matched []User
	if err := gormDB.Table(fmt.Sprintf(`"%s"`, strings.ReplaceAll(data, `"`, `""`))).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

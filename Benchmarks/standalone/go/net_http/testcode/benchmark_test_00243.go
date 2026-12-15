// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"
)

type EstimateCoursesHandler struct{}

func (EstimateCoursesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data := strings.TrimFunc(tagHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	os.Remove("/var/app/data/" + processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateCourses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /courses/estimate", EstimateCoursesHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ResumeArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/articles/resume/")
	_ = jwt.MapClaims{"value": pathValue}
	data := fmt.Sprintf("%.65536s", pathValue)
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(wrapped)))
}

func registerResumeArticles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/articles/resume/", func(w http.ResponseWriter, r *http.Request) { ResumeArticles(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PrioritizeCoursesHandler struct{}

func (PrioritizeCoursesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = jwt.MapClaims{"value": graphqlVar}
	var text strings.Builder
	fmt.Fprintf(&text, "%s", graphqlVar)
	data := text.String()
	elementBlock := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	fmt.Fprintln(os.Stderr, "user action: "+elementBlock)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeCourses(serveMux *http.ServeMux) {
	serveMux.Handle("/courses/prioritize", PrioritizeCoursesHandler{})
}

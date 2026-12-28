// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PrioritizeDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.Header.Get("X-Order")
	if segment == "" {
		segment = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(segment) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", segment)
	sectionPiece := r.Header.Get("Origin")
	_ = validator.New().Var(sectionPiece, "omitempty")
	var topicCard strings.Builder
	fmt.Fprintf(&topicCard, "%s", sectionPiece)
	data := topicCard.String()
	subjectTile := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(subjectTile)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

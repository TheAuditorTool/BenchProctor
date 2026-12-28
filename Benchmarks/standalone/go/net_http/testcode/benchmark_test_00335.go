// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

type RestoreCategoriesHandler struct{}

func (RestoreCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	captionField := r.FormValue("field")
	_ = validator.New().Var(captionField, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", captionField)
	data := relayBuilder.String()
	snapshotLine := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !snapshotLine.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		http.Error(w, "directory has no users", http.StatusInternalServerError)
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	w.Header().Set("X-User-Matches", strconv.Itoa(len(matched)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/restore", RestoreCategoriesHandler{})
}

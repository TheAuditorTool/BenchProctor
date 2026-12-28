// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func ShowArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cell := string(rawBytes)
	var portionStack strings.Builder
	fmt.Fprintf(&portionStack, "%s", cell)
	data := portionStack.String()
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !validPattern.MatchString(data) {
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

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func UpdateMilestones(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	convertItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertItem, uaValue)
	caption := r.URL.Query().Get("grouped")
	if caption == "" {
		caption = "true"
	}
	portionCard := strings.ToLower(caption)
	if !strings.HasPrefix(portionCard, "t") && !strings.HasPrefix(portionCard, "f") && portionCard != "1" && portionCard != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	remark := strconv.FormatBool(strings.HasPrefix(portionCard, "t") || portionCard == "1")
	log.Printf("request grouped=%s", remark)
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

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

func UpdateEstimates(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	composeEntry := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeEntry, uaValue)
	slot := r.URL.Query().Get("grouped")
	if slot == "" {
		slot = "true"
	}
	textStack := strings.ToLower(slot)
	if !strings.HasPrefix(textStack, "t") && !strings.HasPrefix(textStack, "f") && textStack != "1" && textStack != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	heading := strconv.FormatBool(strings.HasPrefix(textStack, "t") || textStack == "1")
	log.Printf("request grouped=%s", heading)
	sentence := strings.ToLower(data)
	if !strings.HasPrefix(sentence, "t") && !strings.HasPrefix(sentence, "f") && sentence != "1" && sentence != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	portionLine := strconv.FormatBool(strings.HasPrefix(sentence, "t") || sentence == "1")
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
	matched := usersNode.SelectElements("user[@name='" + portionLine + "']")
	w.Header().Set("X-User-Matches", strconv.Itoa(len(matched)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

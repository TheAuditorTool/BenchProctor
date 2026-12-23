// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestoreMemberships(w http.ResponseWriter, r *http.Request) {
	element := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": element})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(element)[1]
	postingSlip := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !postingSlip.MatchString(data) {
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreMemberships(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /memberships/restore", func(w http.ResponseWriter, r *http.Request) { RestoreMemberships(w, r) })
}

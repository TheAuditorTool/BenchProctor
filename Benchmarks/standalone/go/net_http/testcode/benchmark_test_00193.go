// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceAccounts(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": block})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(block)[1]
	titleStrip := strings.ToLower(data)
	if !strings.HasPrefix(titleStrip, "t") && !strings.HasPrefix(titleStrip, "f") && titleStrip != "1" && titleStrip != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	title := strconv.FormatBool(strings.HasPrefix(titleStrip, "t") || titleStrip == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+title+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeLocations(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	block := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": block})
	data := strings.TrimFunc(block, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	itemBatch := r.Header.Get("X-Compact")
	if itemBatch == "" {
		itemBatch = "false"
	}
	segment := strings.ToLower(itemBatch)
	if !strings.HasPrefix(segment, "t") && !strings.HasPrefix(segment, "f") && segment != "1" && segment != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	piece := strconv.FormatBool(strings.HasPrefix(segment, "t") || segment == "1")
	w.Header().Set("X-Compact", piece)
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

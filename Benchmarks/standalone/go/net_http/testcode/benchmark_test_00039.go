// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PrioritizeContractsHandler struct{}

func (PrioritizeContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	piece := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": piece})
	data := strings.TrimFunc(piece, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	topicBatch := r.Header.Get("X-Compact")
	if topicBatch == "" {
		topicBatch = "false"
	}
	segment := strings.ToLower(topicBatch)
	if !strings.HasPrefix(segment, "t") && !strings.HasPrefix(segment, "f") && segment != "1" && segment != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	title := strconv.FormatBool(strings.HasPrefix(segment, "t") || segment == "1")
	w.Header().Set("X-Compact", title)
	heading := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !heading.MatchString(data) {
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

func registerPrioritizeContracts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /contracts/prioritize", PrioritizeContractsHandler{})
}

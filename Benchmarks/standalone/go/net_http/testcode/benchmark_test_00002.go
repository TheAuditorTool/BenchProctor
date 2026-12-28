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
	"gopkg.in/yaml.v3"
)

type ApproveTicketsHandler struct{}

func (ApproveTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var slot struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&slot); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	columnSheet := slot.Item.Value
	_ = (&yaml.Node{}).Encode(columnSheet)
	var data string
	switch chunk := strings.TrimSpace(columnSheet); {
	case chunk == "":
		data = ""
	case len(chunk) > 65536:
		data = chunk[:65536]
	default:
		data = chunk
	}
	caption := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !caption.MatchString(data) {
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

func registerApproveTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/approve", ApproveTicketsHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func RatePortfolios(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	piece := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(piece)
	topicPanel := strings.NewReplacer("\x00", "").Replace
	data := topicPanel(piece)
	block := strings.ToLower(data)
	if !strings.HasPrefix(block, "t") && !strings.HasPrefix(block, "f") && block != "1" && block != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(block, "t") || block == "1")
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
	matched := usersNode.SelectElements("user[@name='" + portion + "']")
	w.Header().Set("X-User-Matches", strconv.Itoa(len(matched)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRatePortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /portfolios/rate", func(w http.ResponseWriter, r *http.Request) { RatePortfolios(w, r) })
}

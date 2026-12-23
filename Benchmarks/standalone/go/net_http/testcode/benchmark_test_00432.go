// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"gopkg.in/yaml.v3"
)

func ArchivePayouts(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segment := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(segment)
	data := segment
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	slotBatch := r.Header.Get("X-Threshold")
	if slotBatch == "" {
		slotBatch = "0.5"
	}
	var element float64
	if _, err := fmt.Sscanf(slotBatch, "%f", &element); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	block := strconv.FormatFloat(element, 'f', -1, 64)
	log.Printf("request threshold=%s", block)
	heading := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !heading.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	directoryFile, err := os.Open("/var/app/data/directory.xml")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		http.Error(w, "invalid member id", http.StatusBadRequest)
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		w.Header().Set("X-Member-Team", teamNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

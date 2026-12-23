// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"gopkg.in/yaml.v3"
)

func ReviewCoupons(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	title := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(title)
	data := title
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	excerptPart := r.Header.Get("X-Threshold")
	if excerptPart == "" {
		excerptPart = "0.5"
	}
	var piece float64
	if _, err := fmt.Sscanf(excerptPart, "%f", &piece); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatFloat(piece, 'f', -1, 64)
	log.Printf("request threshold=%s", portion)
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

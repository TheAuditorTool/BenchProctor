// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"regexp"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func SplitParcels(w http.ResponseWriter, r *http.Request) {
	var content struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&content); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	elementStrip := content.Item.Value
	_ = (&yaml.Node{}).Encode(elementStrip)
	slot := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !slot.MatchString(elementStrip) {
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+elementStrip+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /parcels/split", func(w http.ResponseWriter, r *http.Request) { SplitParcels(w, r) })
}

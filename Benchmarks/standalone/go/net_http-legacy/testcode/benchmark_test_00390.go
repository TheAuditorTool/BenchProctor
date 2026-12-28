// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func PinPrices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(extent)
	rowStack, _ := hex.DecodeString(extent)
	data := string(rowStack)
	element := strings.ToLower(data)
	if !strings.HasPrefix(element, "t") && !strings.HasPrefix(element, "f") && element != "1" && element != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	cellSlip := strconv.FormatBool(strings.HasPrefix(element, "t") || element == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+cellSlip+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinPrices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/prices/pin", func(w http.ResponseWriter, r *http.Request) { PinPrices(w, r) })
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"gopkg.in/yaml.v3"
)

func DetailListings(w http.ResponseWriter, r *http.Request) {
	piece := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(piece)
	data := fmt.Sprintf("%.65536s", piece)
	slotBlock := strings.ToLower(data)
	if !strings.HasPrefix(slotBlock, "t") && !strings.HasPrefix(slotBlock, "f") && slotBlock != "1" && slotBlock != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(slotBlock, "t") || slotBlock == "1")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + portion + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		http.Error(w, "invalid member id", http.StatusBadRequest)
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		w.Header().Set("X-Member-Team", teamNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

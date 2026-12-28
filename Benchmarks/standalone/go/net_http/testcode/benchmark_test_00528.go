// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

func ReviewForecasts(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	chunk := strings.Split(uaValue, ",")
	for i, elementStrip := range chunk {
		chunk[i] = strings.TrimSpace(elementStrip)
	}
	data := strings.Join(chunk, ",")
	sentence := strings.ToLower(data)
	if !strings.HasPrefix(sentence, "t") && !strings.HasPrefix(sentence, "f") && sentence != "1" && sentence != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	remark := strconv.FormatBool(strings.HasPrefix(sentence, "t") || sentence == "1")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + remark + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		http.Error(w, "invalid member id", http.StatusBadRequest)
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		w.Header().Set("X-Member-Team", teamNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

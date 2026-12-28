// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func SubmitVenues(w http.ResponseWriter, r *http.Request) {
	_, remark, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	stripUnit := remark.Filename
	data := strings.ReplaceAll(stripUnit, "\x00", "")
	heading := r.URL.Query().Get("grouped")
	if heading == "" {
		heading = "true"
	}
	chunk := strings.ToLower(heading)
	if !strings.HasPrefix(chunk, "t") && !strings.HasPrefix(chunk, "f") && chunk != "1" && chunk != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	titleSheet := strconv.FormatBool(strings.HasPrefix(chunk, "t") || chunk == "1")
	w.Header().Set("Link", "</reports?grouped=" + url.QueryEscape(titleSheet) + ">; rel=\"self\"")
	var textLot float64
	if _, err := fmt.Sscanf(data, "%f", &textLot); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	clauseRow := strconv.FormatFloat(textLot, 'f', -1, 64)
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+clauseRow+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

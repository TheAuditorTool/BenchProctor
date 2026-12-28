// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func NotifyGuests(w http.ResponseWriter, r *http.Request) {
	_, chunk, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	noticeLot := chunk.Filename
	data := strings.ReplaceAll(noticeLot, "\x00", "")
	slot := r.URL.Query().Get("grouped")
	if slot == "" {
		slot = "true"
	}
	caption := strings.ToLower(slot)
	if !strings.HasPrefix(caption, "t") && !strings.HasPrefix(caption, "f") && caption != "1" && caption != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	sentence := strconv.FormatBool(strings.HasPrefix(caption, "t") || caption == "1")
	w.Header().Set("Link", "</reports?grouped=" + url.QueryEscape(sentence) + ">; rel=\"self\"")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

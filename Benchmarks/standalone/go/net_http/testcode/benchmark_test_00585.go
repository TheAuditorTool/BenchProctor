// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func UnlockCategories(w http.ResponseWriter, r *http.Request) {
	portion := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(portion)
	data := strings.Join(strings.FieldsFunc(portion, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	captionRecord := strings.ToLower(data)
	if !strings.HasPrefix(captionRecord, "t") && !strings.HasPrefix(captionRecord, "f") && captionRecord != "1" && captionRecord != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	piece := strconv.FormatBool(strings.HasPrefix(captionRecord, "t") || captionRecord == "1")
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+piece+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

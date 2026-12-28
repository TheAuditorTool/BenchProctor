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

type SplitCollectionsHandler struct{}

func (SplitCollectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(caption)
	data := caption
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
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
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		http.Error(w, "directory has no users", http.StatusInternalServerError)
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	w.Header().Set("X-User-Matches", strconv.Itoa(len(matched)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitCollections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /collections/split", SplitCollectionsHandler{})
}

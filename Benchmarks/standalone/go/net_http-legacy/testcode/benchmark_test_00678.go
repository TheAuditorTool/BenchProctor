// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type CancelPortfoliosHandler struct{}

func (CancelPortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	slot := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(slot)
	var listingRow strings.Builder
	fmt.Fprintf(&listingRow, "%s", slot)
	data := listingRow.String()
	note := strings.ToLower(data)
	if !strings.HasPrefix(note, "t") && !strings.HasPrefix(note, "f") && note != "1" && note != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	posting := strconv.FormatBool(strings.HasPrefix(note, "t") || note == "1")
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
	matched := usersNode.SelectElements("user[@name='" + posting + "']")
	w.Header().Set("X-User-Matches", strconv.Itoa(len(matched)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelPortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("/portfolios/cancel", CancelPortfoliosHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func EstimateDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(extent)
	data := strings.ReplaceAll(extent, "\x00", "")
	passageLeaf := r.Header.Get("X-Direction")
	if passageLeaf == "" {
		passageLeaf = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passageLeaf) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", passageLeaf)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateDeposits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deposits/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateDeposits(w, r) })
}

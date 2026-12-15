// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

func ActivateSuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(userID)[1]
	xmlDoc, xmlErr := xmlquery.Parse(strings.NewReader("<root><user/></root>"))
	if xmlErr != nil {
		http.Error(w, xmlErr.Error(), http.StatusInternalServerError)
		return
	}
	xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateSuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/suppliers/activate", func(w http.ResponseWriter, r *http.Request) { ActivateSuppliers(w, r) })
}

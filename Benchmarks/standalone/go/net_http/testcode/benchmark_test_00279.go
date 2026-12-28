// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"gopkg.in/yaml.v3"
)

type ReviewCustomersHandler struct{}

func (ReviewCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var heading struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&heading); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summarySlip := heading.Item.Value
	_ = (&yaml.Node{}).Encode(summarySlip)
	var remark float64
	if _, err := fmt.Sscanf(summarySlip, "%f", &remark); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	content := strconv.FormatFloat(remark, 'f', -1, 64)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+content+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /customers/review", ReviewCustomersHandler{})
}

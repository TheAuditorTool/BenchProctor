// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func PriceBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	data := string(bytes.TrimSpace([]byte(xmlBody)))
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceBadges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/badges/price", func(w http.ResponseWriter, r *http.Request) { PriceBadges(w, r) })
}

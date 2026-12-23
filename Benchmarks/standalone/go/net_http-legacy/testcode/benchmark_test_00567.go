// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"regexp"
)

func CreateDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	extent := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !extent.MatchString(region) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	sentenceLeaf, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panel := string(sentenceLeaf)
	var data string
	if panel != "" {
		data = panel
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
)

type TransferClaimsHandler struct{}

func (TransferClaimsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	part := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !part.MatchString(region) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	pieceRecord, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	element := string(pieceRecord)
	var data string
	if element != "" {
		data = element
	}
	entry := strings.ToLower(data)
	if !strings.HasPrefix(entry, "t") && !strings.HasPrefix(entry, "f") && entry != "1" && entry != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatBool(strings.HasPrefix(entry, "t") || entry == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", caption); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferClaims(serveMux *http.ServeMux) {
	serveMux.Handle("/claims/transfer", TransferClaimsHandler{})
}

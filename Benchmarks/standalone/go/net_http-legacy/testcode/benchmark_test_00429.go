// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io/ioutil"
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func MergeWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(rawBody)
	data := string(decodedBytes)
	processed := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warehouses/merge", func(w http.ResponseWriter, r *http.Request) { MergeWarehouses(w, r) })
}

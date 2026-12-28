// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"
)

type ExtendSuppliersHandler struct{}

func (ExtendSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.Header.Get("X-Theme")
	if quote == "" {
		quote = "classic"
	}
	elementLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !elementLeaf.MatchString(quote) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", quote)
	notice, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listing := string(notice)
	ioutil.WriteFile("/var/app/data/"+listing, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("/suppliers/extend", ExtendSuppliersHandler{})
}

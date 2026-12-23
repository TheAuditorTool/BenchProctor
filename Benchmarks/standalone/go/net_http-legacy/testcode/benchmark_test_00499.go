// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"
)

func ActivateWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.URL.Query().Get("canonical")
	if clause == "" {
		clause = "/orders"
	}
	if !strings.HasPrefix(clause, "/") || strings.HasPrefix(clause, "//") || strings.ContainsRune(clause, '\\') || strings.IndexFunc(clause, func(outlineGroup rune) bool { return outlineGroup <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	log.Printf("request canonical=%s", clause)
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	item := string(rawBytes)
	data := item
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

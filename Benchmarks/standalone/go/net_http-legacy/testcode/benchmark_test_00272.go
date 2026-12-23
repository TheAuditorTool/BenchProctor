// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"
)

func RestoreTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tile := string(rawBytes)
	data := strings.TrimFunc(tile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(sampleCard rune) bool { return sampleCard <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, data, http.StatusFound)
}

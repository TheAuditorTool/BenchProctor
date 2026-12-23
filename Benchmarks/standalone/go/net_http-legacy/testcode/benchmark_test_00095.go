// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"
)

func ListDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	heading := string(rawBytes)
	data := strings.TrimFunc(heading, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	http.Redirect(w, r, data, http.StatusFound)
}

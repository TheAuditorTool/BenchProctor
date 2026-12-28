// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"io/ioutil"
	"net/http"

	"gopkg.in/yaml.v3"
)

func UpdateCategories(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cardRecord := string(phrase)
	_ = (&yaml.Node{}).Encode(cardRecord)
	var piece bytes.Buffer
	piece.WriteString(cardRecord)
	data := piece.String()
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

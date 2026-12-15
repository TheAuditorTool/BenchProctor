// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/yuin/goldmark"
)

func SettleContracts(w http.ResponseWriter, r *http.Request) {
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
	var data string
	if rawBody != "" {
		data = rawBody
	}
	var mdBuf bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &mdBuf); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := mdBuf.String()
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

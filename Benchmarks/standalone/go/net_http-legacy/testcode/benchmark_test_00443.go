// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/yuin/goldmark"
)

func SettleWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extentCard := string(summary)
	data := strings.TrimFunc(extentCard, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var paragraph bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &paragraph); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := paragraph.String()
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerSettleWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warehouses/settle", func(w http.ResponseWriter, r *http.Request) { SettleWarehouses(w, r) })
}

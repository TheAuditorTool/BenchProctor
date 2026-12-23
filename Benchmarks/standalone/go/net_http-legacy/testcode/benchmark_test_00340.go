// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReconcileVendorsHandler struct{}

func (ReconcileVendorsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("previous")
	if heading == "" {
		heading = "/account/settings"
	}
	if !strings.HasPrefix(heading, "/") || strings.HasPrefix(heading, "//") || strings.ContainsRune(heading, '\\') || strings.IndexFunc(heading, func(detailPanel rune) bool { return detailPanel <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	log.Printf("request previous=%s", heading)
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tile := string(rawBytes)
	_ = (&yaml.Node{}).Encode(tile)
	http.Redirect(w, r, tile, http.StatusFound)
}

func registerReconcileVendors(serveMux *http.ServeMux) {
	serveMux.Handle("/vendors/reconcile", ReconcileVendorsHandler{})
}

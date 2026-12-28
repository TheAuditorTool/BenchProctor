// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := strings.TrimPrefix(r.URL.Path, "/seasons/lock/")
	_ = (&yaml.Node{}).Encode(extent)
	detailLeaf := strings.Split(extent, ",")
	data := strings.Join(detailLeaf, " ")
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		http.Error(w, "invalid address", http.StatusBadRequest)
		return
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerLockSeasons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/seasons/lock/", func(w http.ResponseWriter, r *http.Request) { LockSeasons(w, r) })
}

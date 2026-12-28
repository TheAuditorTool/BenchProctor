// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"
)

func ListDispatches(w http.ResponseWriter, r *http.Request) {
	cell := r.Host
	splitFields := strings.Split(cell, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerListDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /dispatches/list", func(w http.ResponseWriter, r *http.Request) { ListDispatches(w, r) })
}

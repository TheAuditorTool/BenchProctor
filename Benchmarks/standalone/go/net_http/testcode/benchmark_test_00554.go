// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
)

func UnlockPlans(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	var data string
	if acceptValue != "" {
		data = acceptValue
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerUnlockPlans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /plans/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockPlans(w, r) })
}

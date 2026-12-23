// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ReopenProducts(w http.ResponseWriter, r *http.Request) {
	snapshot, _, _ := r.BasicAuth()
	_ = validator.New().Var(snapshot, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(snapshot)[1]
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

func registerReopenProducts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /products/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenProducts(w, r) })
}

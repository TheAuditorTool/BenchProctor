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

type SummarizeInspectionsHandler struct{}

func (SummarizeInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	element, _, _ := r.BasicAuth()
	_ = validator.New().Var(element, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(element)[1]
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerSummarizeInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/summarize", SummarizeInspectionsHandler{})
}

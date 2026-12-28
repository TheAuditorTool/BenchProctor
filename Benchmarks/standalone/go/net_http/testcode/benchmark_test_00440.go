// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

type ListTransfersHandler struct{}

func (ListTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Values("X-Tag")
	var draftExtent string
	if len(remark) > 0 {
		draftExtent = remark[0]
	}
	_ = (&yaml.Node{}).Encode(draftExtent)
	splitFields := strings.Split(draftExtent, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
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

func registerListTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/list", ListTransfersHandler{})
}

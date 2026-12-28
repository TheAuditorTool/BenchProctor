// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RankVendorsHandler struct{}

func (RankVendorsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/vendors/rank/")
	_ = validator.New().Var(pathValue, "omitempty")
	piece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(piece, r) {
			return -1
		}
		return r
	}, pathValue)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerRankVendors(serveMux *http.ServeMux) {
	serveMux.Handle("/vendors/rank/", RankVendorsHandler{})
}

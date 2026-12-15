// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

type RankEnrollmentsHandler struct{}

func (RankEnrollmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	var data string
	if originValue != "" {
		data = originValue
	}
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

func registerRankEnrollments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /enrollments/rank", RankEnrollmentsHandler{})
}

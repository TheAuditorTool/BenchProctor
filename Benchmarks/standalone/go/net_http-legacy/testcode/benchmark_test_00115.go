// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func ReserveClinics(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(authHeader)
	data := draftBuf.String()
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerReserveClinics(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/clinics/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveClinics(w, r) })
}

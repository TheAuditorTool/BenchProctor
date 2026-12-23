// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PauseFleetsHandler struct{}

func (PauseFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	remarkRecord := string(item)
	_ = jwt.MapClaims{"value": remarkRecord}
	data := strings.Join(strings.FieldsFunc(remarkRecord, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerPauseFleets(serveMux *http.ServeMux) {
	serveMux.Handle("/fleets/pause", PauseFleetsHandler{})
}

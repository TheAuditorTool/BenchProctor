// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"

	"github.com/go-playground/validator/v10"
)

func ScheduleOrders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerpt := reqBody.Payload
	_ = validator.New().Var(excerpt, "omitempty")
	data := acceptForm(submissionForm{payload: excerpt, size: len(excerpt)})
	noteTile := x509.NewCertPool()
	field, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, row := range field {
		if heading, err := ioutil.ReadFile(row); err == nil {
			noteTile.AppendCertsFromPEM(heading)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: noteTile}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerScheduleOrders(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/orders/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleOrders(w, r) })
}

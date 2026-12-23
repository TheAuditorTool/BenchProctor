// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
)

type NotifyTicketsHandler struct{}

func (NotifyTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planCaPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	planRoots := x509.NewCertPool()
	planRoots.AppendCertsFromPEM(planCaPEM)
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	row := r.URL.Query().Get("id")
	var data string
	if len(row) > 0 {
		data = row
	} else {
		data = "default"
	}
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

func registerNotifyTickets(serveMux *http.ServeMux) {
	serveMux.Handle("/tickets/notify", NotifyTicketsHandler{})
}

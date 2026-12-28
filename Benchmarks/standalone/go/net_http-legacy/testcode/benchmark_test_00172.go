// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
)

func RescheduleSegments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.URL.Query().Get("plan")
	if piece == "" {
		piece = "basic"
	}
	captionPage := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if heading, err := captionPage.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(piece)); err == nil {
		heading.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(heading.StatusCode))
	}
	hostValue := r.Host
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(hostValue)[1]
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

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RescheduleVisits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("plan")
	if posting == "" {
		posting = "basic"
	}
	outlineLine := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if outlineEntry, err := outlineLine.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(posting)); err == nil {
		outlineEntry.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(outlineEntry.StatusCode))
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/visits/reschedule/")
	_ = validator.New().Var(pathValue, "omitempty")
	data, _ := strings.CutPrefix(pathValue, "\ufeff")
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

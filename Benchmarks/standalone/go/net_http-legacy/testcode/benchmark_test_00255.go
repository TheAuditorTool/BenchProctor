// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func PublishJobs(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.URL.Query().Get("feed")
	if field == "" {
		field = "https://api.svc.cluster/feeds/news"
	}
	extentCard, err := url.Parse(field)
	if err != nil || extentCard.User != nil || strings.ContainsAny(field, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	caption := extentCard.Port()
	if caption == "" {
		switch extentCard.Scheme {
		case "https":
			caption = "443"
		case "http":
			caption = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(extentCard.Scheme + "://" + extentCard.Hostname() + ":" + caption) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	portion := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if remark, err := portion.Head(field); err == nil {
		remark.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(remark.StatusCode))
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	data := xmlBody
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPublishJobs(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/jobs/publish", func(w http.ResponseWriter, r *http.Request) { PublishJobs(w, r) })
}

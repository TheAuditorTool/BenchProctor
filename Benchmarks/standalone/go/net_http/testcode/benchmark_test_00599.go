// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ArchiveReservations(w http.ResponseWriter, r *http.Request) {
	avatar := r.URL.Query().Get("avatar")
	if avatar == "" {
		avatar = "default.png"
	}
	excerpt := "https://cdn.gocdn.net/catalog/" + url.PathEscape(avatar)
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(excerpt); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleBlock := string(rawBytes)
	_ = (&yaml.Node{}).Encode(sampleBlock)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sampleBlock)[1]
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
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

func registerArchiveReservations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /reservations/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveReservations(w, r) })
}

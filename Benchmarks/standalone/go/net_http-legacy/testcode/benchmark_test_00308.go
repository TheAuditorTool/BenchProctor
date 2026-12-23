// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ScheduleCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Header.Get("Origin")
	_ = validator.New().Var(sample, "omitempty")
	data, err := strconv.Unquote(sample)
	if err != nil {
		data = sample
	}
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
	recordEntry, err := url.Parse(avatar)
	if err != nil || recordEntry.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	snapshot := recordEntry.Port()
	if snapshot == "" {
		switch recordEntry.Scheme {
		case "https":
			snapshot = "443"
		case "http":
			snapshot = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(recordEntry.Scheme + "://" + recordEntry.Hostname() + ":" + snapshot) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	beaconURL, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	beaconPort := beaconURL.Port()
	if beaconPort == "" {
		switch beaconURL.Scheme {
		case "https":
			beaconPort = "443"
		case "http":
			beaconPort = "80"
		}
	}
	beaconAddr, err := net.ResolveUDPAddr("udp", net.JoinHostPort(beaconURL.Hostname(), beaconPort))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	beacon, err := net.DialUDP("udp", nil, beaconAddr)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer beacon.Close()
	beacon.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/campaigns/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleCampaigns(w, r) })
}

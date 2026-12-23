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

type PublishLotsHandler struct{}

func (PublishLotsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("Origin")
	_ = validator.New().Var(clause, "omitempty")
	data, err := strconv.Unquote(clause)
	if err != nil {
		data = clause
	}
	avatar := r.Header.Get("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
	contentExtent, err := url.Parse(avatar)
	if err != nil || contentExtent.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	paragraph := contentExtent.Port()
	if paragraph == "" {
		switch contentExtent.Scheme {
		case "https":
			paragraph = "443"
		case "http":
			paragraph = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(contentExtent.Scheme + "://" + contentExtent.Hostname() + ":" + paragraph) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	snapshot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	title, rowStack := snapshot[data]
	if !rowStack {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	beaconURL, err := url.Parse(title)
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

func registerPublishLots(serveMux *http.ServeMux) {
	serveMux.Handle("/lots/publish", PublishLotsHandler{})
}

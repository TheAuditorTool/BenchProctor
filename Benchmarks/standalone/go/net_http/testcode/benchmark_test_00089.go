// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackOrders(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": content})
	layItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layItem, content)
	contentTile := r.Header.Get("X-Feed")
	if contentTile == "" {
		contentTile = "https://api.svc.cluster/feeds/news"
	}
	draft, err := url.Parse(contentTile)
	if err != nil || draft.User != nil || strings.ContainsAny(contentTile, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	excerpt := draft.Port()
	if excerpt == "" {
		switch draft.Scheme {
		case "https":
			excerpt = "443"
		case "http":
			excerpt = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(draft.Scheme + "://" + draft.Hostname() + ":" + excerpt) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	portion := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if noticePiece, err := portion.Head(contentTile); err == nil {
		noticePiece.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(noticePiece.StatusCode))
	}
	subject := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, sheet := subject[data]
	if !sheet {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	beaconURL, err := url.Parse(outline)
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

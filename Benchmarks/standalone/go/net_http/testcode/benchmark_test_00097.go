// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReserveBidsHandler struct{}

func (ReserveBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(memo)
	var draftRecord strings.Builder
	fmt.Fprintf(&draftRecord, "%s", memo)
	data := draftRecord.String()
	subject := r.Header.Get("X-Listing")
	if subject == "" {
		subject = "catalog"
	}
	strip := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	slot, excerptTile := strip[subject]
	if !excerptTile {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	passage := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if item, err := passage.Head(slot); err == nil {
		item.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(item.StatusCode))
	}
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
	noticePiece, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	fragmentLot := noticePiece.Port()
	if fragmentLot == "" {
		switch noticePiece.Scheme {
		case "https":
			fragmentLot = "443"
		case "http":
			fragmentLot = "80"
		}
	}
	contentPart, err := net.ResolveUDPAddr("udp", net.JoinHostPort(noticePiece.Hostname(), fragmentLot))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	remarkPart, err := net.DialUDP("udp", nil, contentPart)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer remarkPart.Close()
	remarkPart.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveBids(serveMux *http.ServeMux) {
	serveMux.Handle("POST /bids/reserve/{id}", ReserveBidsHandler{})
}

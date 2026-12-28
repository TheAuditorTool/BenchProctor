// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type ArchiveKitsHandler struct{}

func (ArchiveKitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(row)
	sampleLine, _ := hex.DecodeString(row)
	data := string(sampleLine)
	item := r.URL.Query().Get("feed")
	if item == "" {
		item = "https://api.svc.cluster/feeds/news"
	}
	subject, err := url.Parse(item)
	if err != nil || subject.User != nil || strings.ContainsAny(item, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	phrase := subject.Port()
	if phrase == "" {
		switch subject.Scheme {
		case "https":
			phrase = "443"
		case "http":
			phrase = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(subject.Scheme + "://" + subject.Hostname() + ":" + phrase) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Feed", item)
	headingRecord := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	samplePiece, chunkLine := headingRecord[data]
	if !chunkLine {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(samplePiece) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerArchiveKits(serveMux *http.ServeMux) {
	serveMux.Handle("/kits/archive", ArchiveKitsHandler{})
}

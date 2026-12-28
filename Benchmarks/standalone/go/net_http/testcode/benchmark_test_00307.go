// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type AssignTransfersHandler struct{}

func (AssignTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Shortcut")
	if caption == "" {
		caption = "orders"
	}
	chunkBlock := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	panel, sheetCard := chunkBlock[caption]
	if !sheetCard {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", panel)
	stripItem := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": stripItem})
	var data string
	switch stripBlock := strings.TrimSpace(stripItem); {
	case stripBlock == "":
		data = ""
	case len(stripBlock) > 65536:
		data = stripBlock[:65536]
	default:
		data = stripBlock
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
	http.Redirect(w, r, data, http.StatusFound)
}

func registerAssignTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/assign", AssignTransfersHandler{})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type TransferPackagesHandler struct{}

func (TransferPackagesHandler) handle(c *gin.Context) {
	extent := c.GetHeader("X-Shortcut")
	if extent == "" {
		extent = "orders"
	}
	rowColumn := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	panelCard, elementEntry := rowColumn[extent]
	if !elementEntry {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", panelCard)
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	var data string
	switch pageUnit := strings.TrimSpace(originValue); {
	case pageUnit == "":
		data = ""
	case len(pageUnit) > 65536:
		data = pageUnit[:65536]
	default:
		data = pageUnit
	}
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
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
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Redirect(http.StatusFound, data)
}

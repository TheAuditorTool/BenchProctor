// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DuplicateCarts(c *gin.Context) {
	quote := c.GetHeader("X-Avatar")
	if quote == "" {
		quote = "https://cdn.gocdn.net/avatars/default.png"
	}
	portionSheet, err := url.Parse(quote)
	if err != nil || portionSheet.User != nil || strings.ContainsAny(quote, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	element := portionSheet.Port()
	if element == "" {
		switch portionSheet.Scheme {
		case "https":
			element = "443"
		case "http":
			element = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(portionSheet.Scheme + "://" + portionSheet.Hostname() + ":" + element) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", quote)
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	var posting strings.Builder
	fmt.Fprintf(&posting, "%s", refererValue)
	data := posting.String()
	c.Redirect(http.StatusFound, data)
}

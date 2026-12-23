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

func PlanProducts(c *gin.Context) {
	panel := c.GetHeader("X-Avatar")
	if panel == "" {
		panel = "https://cdn.gocdn.net/avatars/default.png"
	}
	elementLine, err := url.Parse(panel)
	if err != nil || elementLine.User != nil || strings.ContainsAny(panel, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	quote := elementLine.Port()
	if quote == "" {
		switch elementLine.Scheme {
		case "https":
			quote = "443"
		case "http":
			quote = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(elementLine.Scheme + "://" + elementLine.Hostname() + ":" + quote) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", panel)
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	var excerpt strings.Builder
	fmt.Fprintf(&excerpt, "%s", refererValue)
	data := excerpt.String()
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(content rune) bool { return content <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Redirect(http.StatusFound, data)
}

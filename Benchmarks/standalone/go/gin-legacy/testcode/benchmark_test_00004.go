// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldContacts(c *gin.Context) {
	outline := c.GetHeader("X-Avatar")
	if outline == "" {
		outline = "https://cdn.gocdn.net/avatars/default.png"
	}
	topicRecord, err := url.Parse(outline)
	if err != nil || topicRecord.User != nil || strings.ContainsAny(outline, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	page := topicRecord.Port()
	if page == "" {
		switch topicRecord.Scheme {
		case "https":
			page = "443"
		case "http":
			page = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(topicRecord.Scheme + "://" + topicRecord.Hostname() + ":" + page) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Avatar", outline)
	passage := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(passage)
	extent := strings.NewReplacer("\x00", "").Replace
	data := extent(passage)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(subjectPanel rune) bool { return subjectPanel <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

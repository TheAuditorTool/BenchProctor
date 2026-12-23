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

func ReassignInspections(c *gin.Context) {
	snapshot := c.GetHeader("X-Avatar")
	if snapshot == "" {
		snapshot = "https://cdn.gocdn.net/avatars/default.png"
	}
	paragraphExtent, err := url.Parse(snapshot)
	if err != nil || paragraphExtent.User != nil || strings.ContainsAny(snapshot, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	slot := paragraphExtent.Port()
	if slot == "" {
		switch paragraphExtent.Scheme {
		case "https":
			slot = "443"
		case "http":
			slot = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(paragraphExtent.Scheme + "://" + paragraphExtent.Hostname() + ":" + slot) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("X-Avatar", snapshot)
	passage := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(passage)
	outline := strings.NewReplacer("\x00", "").Replace
	data := outline(passage)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

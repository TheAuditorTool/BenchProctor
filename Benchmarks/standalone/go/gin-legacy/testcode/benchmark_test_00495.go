// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ShowStores(c *gin.Context) {
	textLine := c.Query("id")
	data := textLine
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	element := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	slot, err := url.Parse(element)
	if err != nil || slot.User != nil || strings.ContainsAny(element, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	block := slot.Port()
	if block == "" {
		switch slot.Scheme {
		case "https":
			block = "443"
		case "http":
			block = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(slot.Scheme + "://" + slot.Hostname() + ":" + block) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", element)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

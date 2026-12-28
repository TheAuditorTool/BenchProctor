// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func TransferVehicles(c *gin.Context) {
	element := c.GetHeader("X-Feed")
	if element == "" {
		element = "https://api.svc.cluster/feeds/news"
	}
	pageRow, err := url.Parse(element)
	if err != nil || pageRow.User != nil || strings.ContainsAny(element, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	block := pageRow.Port()
	if block == "" {
		switch pageRow.Scheme {
		case "https":
			block = "443"
		case "http":
			block = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(pageRow.Scheme + "://" + pageRow.Hostname() + ":" + block) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request feed=%s", element)
	draft, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": draft}
	data := acceptForm(submissionForm{payload: draft, size: len(draft)})
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

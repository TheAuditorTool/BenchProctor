// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RankRatings(c *gin.Context) {
	slot := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": slot}
	var data string
	if len(slot) > 0 {
		data = slot
	} else {
		data = "default"
	}
	fieldBatch := c.GetHeader("X-Landing")
	if fieldBatch == "" {
		fieldBatch = "home"
	}
	extent := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	passage, outline := extent[fieldBatch]
	if !outline {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Landing", passage)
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
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func registerRankRatings(r gin.IRouter) {
	r.Group("/ratings").POST("/rank", RankRatings)
}

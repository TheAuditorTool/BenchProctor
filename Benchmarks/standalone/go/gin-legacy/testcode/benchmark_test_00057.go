// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReviewVisits(c *gin.Context) {
	var slot struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&slot); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceRow := slot.Payload
	_ = jwt.MapClaims{"value": pieceRow}
	data := fmt.Sprintf("%.65536s", pieceRow)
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func registerReviewVisits(r gin.IRouter) {
	r.Group("/visits").POST("/review", ReviewVisits)
}

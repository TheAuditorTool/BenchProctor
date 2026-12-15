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

func ReviewCategories(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_ = jwt.MapClaims{"value": jsonValue}
	var fields []string
	for _, field := range strings.Split(jsonValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	parsedURL, parseErr := url.Parse(data)
	if parseErr != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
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
	targetUrl := data
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(targetUrl) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

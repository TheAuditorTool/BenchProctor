// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type UpdateRewardsHandler struct{}

func (UpdateRewardsHandler) handle(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	_ = validator.New().Var(detail, "omitempty")
	parsedURL, err := url.Parse(detail)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(detail, "\\ \t\r\n") {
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
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(detail) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

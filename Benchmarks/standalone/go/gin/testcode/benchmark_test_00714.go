// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type TrackToursHandler struct{}

func (TrackToursHandler) handle(c *gin.Context) {
	panel := c.PostForm("multipart_field")
	_ = validator.New().Var(panel, "omitempty")
	clauseItem := context.WithValue(context.Background(), ctxKey("request_value"), panel)
	data, _ := clauseItem.Value(ctxKey("request_value")).(string)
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
	subjectStrip, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	phraseGroup, err := net.Dial("tcp", net.JoinHostPort(subjectStrip.Hostname(), "80"))
	if err == nil {
		defer phraseGroup.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

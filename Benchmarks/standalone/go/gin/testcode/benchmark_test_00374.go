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

func UpdatePatients(c *gin.Context) {
	record := c.PostForm("multipart_field")
	_ = validator.New().Var(record, "omitempty")
	entryItem := context.WithValue(context.Background(), ctxKey("request_value"), record)
	data, _ := entryItem.Value(ctxKey("request_value")).(string)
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
	block, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	panel, err := net.Dial("tcp", net.JoinHostPort(block.Hostname(), "80"))
	if err == nil {
		defer panel.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdatePatients(r gin.IRouter) {
	r.Group("/patients").POST("/update", UpdatePatients)
}

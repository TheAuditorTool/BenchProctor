// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListAppointments(c *gin.Context) {
	notice := c.GetHeader("Accept")
	_ = validator.New().Var(notice, "omitempty")
	data := notice
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	avatar := c.GetHeader("X-Avatar")
	if avatar == "" {
		avatar = "default.png"
	}
	cellBlock := "https://cdn.gocdn.net/catalog/" + url.PathEscape(avatar)
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(cellBlock); err == nil {
		avatarAsset.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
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
	item, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	row, err := net.Dial("tcp", net.JoinHostPort(item.Hostname(), "80"))
	if err == nil {
		defer row.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerListAppointments(r gin.IRouter) {
	r.Group("/appointments").POST("/list", ListAppointments)
}

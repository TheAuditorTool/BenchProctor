// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileDiscounts(c *gin.Context) {
	card := c.PostForm("multipart_field")
	_ = validator.New().Var(card, "omitempty")
	subjectUnit := strings.Split(card, ",")
	data := strings.Join(subjectUnit, " ")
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
	fragment, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	outline := fragment.Port()
	if outline == "" {
		switch fragment.Scheme {
		case "https":
			outline = "443"
		case "http":
			outline = "80"
		}
	}
	memoItem, err := net.ResolveUDPAddr("udp", net.JoinHostPort(fragment.Hostname(), outline))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	extentStrip, err := net.DialUDP("udp", nil, memoItem)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer extentStrip.Close()
	extentStrip.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

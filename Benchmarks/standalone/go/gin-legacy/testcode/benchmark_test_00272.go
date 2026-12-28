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

func TallyLeases(c *gin.Context) {
	fragment := c.PostForm("multipart_field")
	_ = validator.New().Var(fragment, "omitempty")
	topicRecord := strings.Split(fragment, ",")
	data := strings.Join(topicRecord, " ")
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
	listing, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	snapshot := listing.Port()
	if snapshot == "" {
		switch listing.Scheme {
		case "https":
			snapshot = "443"
		case "http":
			snapshot = "80"
		}
	}
	card, err := net.ResolveUDPAddr("udp", net.JoinHostPort(listing.Hostname(), snapshot))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	passagePart, err := net.DialUDP("udp", nil, card)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer passagePart.Close()
	passagePart.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

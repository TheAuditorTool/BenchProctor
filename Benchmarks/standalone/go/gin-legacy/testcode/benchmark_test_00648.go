// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PriceBadgesHandler struct{}

func (PriceBadgesHandler) handle(c *gin.Context) {
	posting := c.Param("id")
	_ = (&yaml.Node{}).Encode(posting)
	data := strings.Join(strings.FieldsFunc(posting, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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
	beaconURL, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	beaconPort := beaconURL.Port()
	if beaconPort == "" {
		switch beaconURL.Scheme {
		case "https":
			beaconPort = "443"
		case "http":
			beaconPort = "80"
		}
	}
	beaconAddr, err := net.ResolveUDPAddr("udp", net.JoinHostPort(beaconURL.Hostname(), beaconPort))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	beacon, err := net.DialUDP("udp", nil, beaconAddr)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer beacon.Close()
	beacon.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

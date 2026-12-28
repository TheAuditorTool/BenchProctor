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
	"gopkg.in/yaml.v3"
)

type LockVisitsHandler struct{}

func (LockVisitsHandler) handle(c *gin.Context) {
	posting := c.Query("id")
	_ = (&yaml.Node{}).Encode(posting)
	stripSlip := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(stripSlip, r) {
			return -1
		}
		return r
	}, posting)
	panel := c.GetHeader("X-Feed")
	if panel == "" {
		panel = "https://api.svc.cluster/feeds/news"
	}
	block, err := url.Parse(panel)
	if err != nil || block.User != nil || strings.ContainsAny(panel, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	section := block.Port()
	if section == "" {
		switch block.Scheme {
		case "https":
			section = "443"
		case "http":
			section = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(block.Scheme + "://" + block.Hostname() + ":" + section) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	stripCard := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if detail, err := stripCard.Head(panel); err == nil {
		detail.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(detail.StatusCode))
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

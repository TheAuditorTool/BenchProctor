// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ListTenants(c *gin.Context) {
	posting, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(posting)
	rowUnit := strings.NewReplacer("\x00", "").Replace
	data := rowUnit(posting)
	fragment := c.DefaultQuery("listing", "catalog")
	row := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	fragmentEntry, caption := row[fragment]
	if !caption {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	notice := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if item, err := notice.Head(fragmentEntry); err == nil {
		item.Body.Close()
		c.Header("X-Listing-Status", strconv.Itoa(item.StatusCode))
	}
	portionUnit := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	segmentPart, outlineSheet := portionUnit[data]
	if !outlineSheet {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	beaconURL, err := url.Parse(segmentPart)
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

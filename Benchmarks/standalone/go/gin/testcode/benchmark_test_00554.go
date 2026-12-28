// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func AssignClinics(c *gin.Context) {
	detail := c.Param("id")
	_ = (&yaml.Node{}).Encode(detail)
	var memoSheet strings.Builder
	fmt.Fprintf(&memoSheet, "%s", detail)
	data := memoSheet.String()
	block := c.GetHeader("X-Listing")
	if block == "" {
		block = "catalog"
	}
	record := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	panel, sectionTile := record[block]
	if !sectionTile {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	section := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if posting, err := section.Head(panel); err == nil {
		posting.Body.Close()
		c.Header("X-Listing-Status", strconv.Itoa(posting.StatusCode))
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

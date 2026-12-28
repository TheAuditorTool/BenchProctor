// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveTeams(c *gin.Context) {
	record := c.Param("id")
	_ = (&yaml.Node{}).Encode(record)
	var segmentPiece strings.Builder
	fmt.Fprintf(&segmentPiece, "%s", record)
	data := segmentPiece.String()
	detail := c.GetHeader("X-Listing")
	if detail == "" {
		detail = "catalog"
	}
	piece := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	cellExtent, blockRow := piece[detail]
	if !blockRow {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	slotStack := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if columnTile, err := slotStack.Head(cellExtent); err == nil {
		columnTile.Body.Close()
		c.Header("X-Listing-Status", strconv.Itoa(columnTile.StatusCode))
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

func registerApproveTeams(r gin.IRouter) {
	r.Group("/teams").POST("/approve/:id", ApproveTeams)
}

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

func ScheduleAssets(c *gin.Context) {
	element := c.GetHeader("X-Feed")
	if element == "" {
		element = "https://api.svc.cluster/feeds/news"
	}
	summaryPanel, err := url.Parse(element)
	if err != nil || summaryPanel.User != nil || strings.ContainsAny(element, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	phrase := summaryPanel.Port()
	if phrase == "" {
		switch summaryPanel.Scheme {
		case "https":
			phrase = "443"
		case "http":
			phrase = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(summaryPanel.Scheme + "://" + summaryPanel.Hostname() + ":" + phrase) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	cell := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if entry, err := cell.Head(element); err == nil {
		entry.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(entry.StatusCode))
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	postingUnit := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(postingUnit)
	var block strings.Builder
	fmt.Fprintf(&block, "%s", postingUnit)
	data := block.String()
	piece, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	detail := piece.Port()
	if detail == "" {
		switch piece.Scheme {
		case "https":
			detail = "443"
		case "http":
			detail = "80"
		}
	}
	fieldBlock, err := net.ResolveUDPAddr("udp", net.JoinHostPort(piece.Hostname(), detail))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	titleGroup, err := net.DialUDP("udp", nil, fieldBlock)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer titleGroup.Close()
	titleGroup.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

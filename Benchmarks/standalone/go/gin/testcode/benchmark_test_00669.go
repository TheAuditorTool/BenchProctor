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

func ApproveWarranties(c *gin.Context) {
	element := c.GetHeader("X-Feed")
	if element == "" {
		element = "https://api.svc.cluster/feeds/news"
	}
	textPanel, err := url.Parse(element)
	if err != nil || textPanel.User != nil || strings.ContainsAny(element, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	entry := textPanel.Port()
	if entry == "" {
		switch textPanel.Scheme {
		case "https":
			entry = "443"
		case "http":
			entry = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(textPanel.Scheme + "://" + textPanel.Hostname() + ":" + entry) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	block := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if detail, err := block.Head(element); err == nil {
		detail.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(detail.StatusCode))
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
	detailCard := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(detailCard)
	var cell strings.Builder
	fmt.Fprintf(&cell, "%s", detailCard)
	data := cell.String()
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
	piece, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	phrase := piece.Port()
	if phrase == "" {
		switch piece.Scheme {
		case "https":
			phrase = "443"
		case "http":
			phrase = "80"
		}
	}
	quoteRow, err := net.ResolveUDPAddr("udp", net.JoinHostPort(piece.Hostname(), phrase))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	pieceItem, err := net.DialUDP("udp", nil, quoteRow)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer pieceItem.Close()
	pieceItem.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

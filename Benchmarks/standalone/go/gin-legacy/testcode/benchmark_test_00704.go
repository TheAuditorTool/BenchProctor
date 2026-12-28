// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReservePayouts(c *gin.Context) {
	listing := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	notePage, err := url.Parse(listing)
	if err != nil || notePage.User != nil || strings.ContainsAny(listing, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	snapshot := notePage.Port()
	if snapshot == "" {
		switch notePage.Scheme {
		case "https":
			snapshot = "443"
		case "http":
			snapshot = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(notePage.Scheme + "://" + notePage.Hostname() + ":" + snapshot) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	card := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if summary, err := card.Head(listing); err == nil {
		summary.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(summary.StatusCode))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	postingLine := string(rawBytes)
	_ = (&yaml.Node{}).Encode(postingLine)
	data := strings.ReplaceAll(postingLine, "\x00", "")
	outline, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	fragment := outline.Port()
	if fragment == "" {
		switch outline.Scheme {
		case "https":
			fragment = "443"
		case "http":
			fragment = "80"
		}
	}
	chunk, err := net.ResolveUDPAddr("udp", net.JoinHostPort(outline.Hostname(), fragment))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	sheetPage, err := net.DialUDP("udp", nil, chunk)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer sheetPage.Close()
	sheetPage.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReservePayouts(r gin.IRouter) {
	r.Group("/payouts").POST("/reserve", ReservePayouts)
}

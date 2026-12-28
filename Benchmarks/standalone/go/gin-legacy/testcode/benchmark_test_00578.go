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

func ReconcileProjects(c *gin.Context) {
	snapshot := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	cellPage, err := url.Parse(snapshot)
	if err != nil || cellPage.User != nil || strings.ContainsAny(snapshot, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	listing := cellPage.Port()
	if listing == "" {
		switch cellPage.Scheme {
		case "https":
			listing = "443"
		case "http":
			listing = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(cellPage.Scheme + "://" + cellPage.Hostname() + ":" + listing) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	fragment := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if card, err := fragment.Head(snapshot); err == nil {
		card.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(card.StatusCode))
	}
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceLine := string(rawBytes)
	_ = (&yaml.Node{}).Encode(pieceLine)
	data := strings.ReplaceAll(pieceLine, "\x00", "")
	summary := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, chunk := summary[data]
	if !chunk {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	columnStrip, err := url.Parse(outline)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	sectionField := columnStrip.Port()
	if sectionField == "" {
		switch columnStrip.Scheme {
		case "https":
			sectionField = "443"
		case "http":
			sectionField = "80"
		}
	}
	slotPart, err := net.ResolveUDPAddr("udp", net.JoinHostPort(columnStrip.Hostname(), sectionField))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	itemField, err := net.DialUDP("udp", nil, slotPart)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer itemField.Close()
	itemField.Write([]byte("export.ready"))
	c.JSON(200, gin.H{"code": "OK"})
}

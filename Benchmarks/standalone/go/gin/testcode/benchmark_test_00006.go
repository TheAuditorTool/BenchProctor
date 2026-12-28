// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreWorkorders(c *gin.Context) {
	piece := c.GetHeader("Authorization")
	data := strings.ReplaceAll(piece, "\x00", "")
	noticePage := c.GetHeader("X-Feed")
	if noticePage == "" {
		noticePage = "https://api.svc.cluster/feeds/news"
	}
	section, err := url.Parse(noticePage)
	if err != nil || section.User != nil || strings.ContainsAny(noticePage, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	detail := section.Port()
	if detail == "" {
		switch section.Scheme {
		case "https":
			detail = "443"
		case "http":
			detail = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(section.Scheme + "://" + section.Hostname() + ":" + detail) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	record := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if elementLine, err := record.Head(noticePage); err == nil {
		elementLine.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(elementLine.StatusCode))
	}
	posting, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	posting.Header.Set("Accept", "application/json")
	panel := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := panel.Do(posting)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

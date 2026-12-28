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

func RateDrivers(c *gin.Context) {
	record := c.GetHeader("Authorization")
	data := strings.ReplaceAll(record, "\x00", "")
	captionLine := c.GetHeader("X-Feed")
	if captionLine == "" {
		captionLine = "https://api.svc.cluster/feeds/news"
	}
	detail, err := url.Parse(captionLine)
	if err != nil || detail.User != nil || strings.ContainsAny(captionLine, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	panel := detail.Port()
	if panel == "" {
		switch detail.Scheme {
		case "https":
			panel = "443"
		case "http":
			panel = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(detail.Scheme + "://" + detail.Hostname() + ":" + panel) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	posting := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if sentencePage, err := posting.Head(captionLine); err == nil {
		sentencePage.Body.Close()
		c.Header("X-Feed-Status", strconv.Itoa(sentencePage.StatusCode))
	}
	piece := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	section, postingBatch := piece[data]
	if !postingBatch {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	snapshotSheet, err := http.NewRequest(http.MethodGet, section, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	snapshotSheet.Header.Set("Accept", "application/json")
	clauseLeaf := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := clauseLeaf.Do(snapshotSheet)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerRateDrivers(r gin.IRouter) {
	r.Group("/drivers").POST("/rate", RateDrivers)
}

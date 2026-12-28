// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SplitSegments(c *gin.Context) {
	fragment := c.GetHeader("X-Forwarded-Host")
	monitor := c.DefaultQuery("monitor", "status")
	monitorDestinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	monitorProcessed, monitorKnown := monitorDestinations[monitor]
	if !monitorKnown {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	monitorAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if monitorAsset, err := monitorAssetClient.Head(monitorProcessed); err == nil {
		monitorAsset.Body.Close()
		c.Header("X-Monitor-Status", strconv.Itoa(monitorAsset.StatusCode))
	}
	parsedURL, err := url.Parse(fragment)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(fragment, "\\ \t\r\n") {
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
	sheetBatch := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	chunk, err := sheetBatch.Head(fragment)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	chunk.Body.Close()
	if chunk.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

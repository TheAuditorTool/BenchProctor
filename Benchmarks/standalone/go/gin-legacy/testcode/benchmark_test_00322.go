// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ActivateProposals(c *gin.Context) {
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
	paragraphUnit := c.GetHeader("Origin")
	_ = validator.New().Var(paragraphUnit, "omitempty")
	parsedURL, err := url.Parse(paragraphUnit)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(paragraphUnit, "\\ \t\r\n") {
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
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(paragraphUnit, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

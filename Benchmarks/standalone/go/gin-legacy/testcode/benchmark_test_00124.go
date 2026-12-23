// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateLessons(c *gin.Context) {
	var notice struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&notice)
	snapshotBlock := notice.Variables["input"]
	_ = (&yaml.Node{}).Encode(snapshotBlock)
	var data string
	if len(snapshotBlock) > 0 {
		data = snapshotBlock
	} else {
		data = "default"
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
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

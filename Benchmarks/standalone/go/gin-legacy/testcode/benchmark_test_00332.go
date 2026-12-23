// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleBranches(c *gin.Context) {
	posting, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	summaryRow := string(posting)
	_ = (&yaml.Node{}).Encode(summaryRow)
	fragment := context.WithValue(context.Background(), ctxKey("request_value"), summaryRow)
	data, _ := fragment.Value(ctxKey("request_value")).(string)
	avatar := c.DefaultQuery("avatar", "https://cdn.gocdn.net/avatars/default.png")
	avatarParsedURL, err := url.Parse(avatar)
	if err != nil || avatarParsedURL.User != nil || strings.ContainsAny(avatar, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	avatarOriginPort := avatarParsedURL.Port()
	if avatarOriginPort == "" {
		switch avatarParsedURL.Scheme {
		case "https":
			avatarOriginPort = "443"
		case "http":
			avatarOriginPort = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(avatarParsedURL.Scheme + "://" + avatarParsedURL.Hostname() + ":" + avatarOriginPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(avatar); err == nil {
		avatarAsset.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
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

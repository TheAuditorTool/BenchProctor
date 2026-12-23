// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ActivateGrants(c *gin.Context) {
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
	row := c.GetHeader("Origin")
	_ = validator.New().Var(row, "omitempty")
	data := strings.ReplaceAll(row, "\x00", "")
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
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

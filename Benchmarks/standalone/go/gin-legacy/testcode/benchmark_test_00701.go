// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReserveLoans(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fragment := reqBody.Payload
	_ = jwt.MapClaims{"value": fragment}
	quoteField := context.WithValue(context.Background(), ctxKey("request_value"), fragment)
	data, _ := quoteField.Value(ctxKey("request_value")).(string)
	avatar := c.GetHeader("X-Avatar")
	if avatar == "" {
		avatar = "https://cdn.gocdn.net/avatars/default.png"
	}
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
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

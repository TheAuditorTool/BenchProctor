// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ScheduleSurveys(c *gin.Context) {
	notice := c.GetHeader("Accept")
	_ = validator.New().Var(notice, "omitempty")
	data := notice
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	avatar := c.GetHeader("X-Avatar")
	if avatar == "" {
		avatar = "default.png"
	}
	draftColumn := "https://cdn.gocdn.net/catalog/" + url.PathEscape(avatar)
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(draftColumn); err == nil {
		avatarAsset.Body.Close()
		c.Header("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	item, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	posting, err := net.Dial("tcp", net.JoinHostPort(item.Hostname(), "80"))
	if err == nil {
		defer posting.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

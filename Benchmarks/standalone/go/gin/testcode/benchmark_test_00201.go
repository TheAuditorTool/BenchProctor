// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PauseFulfillmentsHandler struct{}

func (PauseFulfillmentsHandler) handle(c *gin.Context) {
	fragment := c.GetHeader("X-Avatar")
	if fragment == "" {
		fragment = "https://cdn.gocdn.net/avatars/default.png"
	}
	noticeItem, err := url.Parse(fragment)
	if err != nil || noticeItem.User != nil || strings.ContainsAny(fragment, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	listing := noticeItem.Port()
	if listing == "" {
		switch noticeItem.Scheme {
		case "https":
			listing = "443"
		case "http":
			listing = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(noticeItem.Scheme + "://" + noticeItem.Hostname() + ":" + listing) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", fragment)
	var extent struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&extent); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraph := extent.Payload
	_, _ = bson.Marshal(bson.M{"value": paragraph})
	data := strings.ReplaceAll(paragraph, "\x00", "")
	c.Redirect(http.StatusFound, data)
}

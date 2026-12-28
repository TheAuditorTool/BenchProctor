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

type CloseTenantsHandler struct{}

func (CloseTenantsHandler) handle(c *gin.Context) {
	summary := c.GetHeader("X-Avatar")
	if summary == "" {
		summary = "https://cdn.gocdn.net/avatars/default.png"
	}
	cardBlock, err := url.Parse(summary)
	if err != nil || cardBlock.User != nil || strings.ContainsAny(summary, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	remark := cardBlock.Port()
	if remark == "" {
		switch cardBlock.Scheme {
		case "https":
			remark = "443"
		case "http":
			remark = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(cardBlock.Scheme + "://" + cardBlock.Hostname() + ":" + remark) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	log.Printf("request avatar=%s", summary)
	var detail struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&detail); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fragment := detail.Payload
	_, _ = bson.Marshal(bson.M{"value": fragment})
	data := strings.ReplaceAll(fragment, "\x00", "")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(subjectStrip rune) bool { return subjectStrip <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Redirect(http.StatusFound, data)
}

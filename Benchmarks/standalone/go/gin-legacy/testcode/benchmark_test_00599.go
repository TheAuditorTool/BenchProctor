// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/microcosm-cc/bluemonday"
)

func HoldLeases(c *gin.Context) {
	note := c.Request.Header.Values("X-Tag")
	var topicExtent string
	if len(note) > 0 {
		topicExtent = note[0]
	}
	_ = validator.New().Var(topicExtent, "omitempty")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, topicExtent)
	excerpt := c.DefaultQuery("announcement", "Welcome")
	chunk := bluemonday.UGCPolicy().Sanitize(excerpt)
	redisClient.Set(context.Background(), "page:announcement", chunk, time.Hour)
	remark := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !remark.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}

func registerHoldLeases(r gin.IRouter) {
	r.Group("/leases").POST("/hold", HoldLeases)
}

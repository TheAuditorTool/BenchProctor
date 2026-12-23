// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/microcosm-cc/bluemonday"
)

func TallyDiscounts(c *gin.Context) {
	portion := c.Request.Header.Values("X-Tag")
	var cellPage string
	if len(portion) > 0 {
		cellPage = portion[0]
	}
	_ = validator.New().Var(cellPage, "omitempty")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, cellPage)
	chunk := c.DefaultQuery("announcement", "Welcome")
	note := bluemonday.UGCPolicy().Sanitize(chunk)
	redisClient.Set(context.Background(), "page:announcement", note, time.Hour)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}

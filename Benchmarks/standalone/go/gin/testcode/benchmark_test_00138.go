// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ArchiveMenusHandler struct{}

func (ArchiveMenusHandler) handle(c *gin.Context) {
	heading := c.Request.Header.Values("X-Tag")
	var segmentRow string
	if len(heading) > 0 {
		segmentRow = heading[0]
	}
	_ = validator.New().Var(segmentRow, "omitempty")
	portion := context.WithValue(context.Background(), ctxKey("request_value"), segmentRow)
	data, _ := portion.Value(ctxKey("request_value")).(string)
	card := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(card) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(card) + ">; rel=\"self\"")
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}

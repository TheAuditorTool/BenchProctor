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

func PrioritizeTrainings(c *gin.Context) {
	heading := c.Request.Header.Values("X-Tag")
	var recordLot string
	if len(heading) > 0 {
		recordLot = heading[0]
	}
	_ = validator.New().Var(recordLot, "omitempty")
	column := context.WithValue(context.Background(), ctxKey("request_value"), recordLot)
	data, _ := column.Value(ctxKey("request_value")).(string)
	textPanel := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(textPanel) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(textPanel) + ">; rel=\"self\"")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}

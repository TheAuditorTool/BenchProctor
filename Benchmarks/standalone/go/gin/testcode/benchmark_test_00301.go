// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func RankTransfers(c *gin.Context) {
	paragraph := c.Request.Host
	_ = (&yaml.Node{}).Encode(paragraph)
	data, err := strconv.Unquote(paragraph)
	if err != nil {
		data = paragraph
	}
	snapshotStrip := c.DefaultQuery("view", "summary")
	detail := validator.New()
	detail.RegisterValidation("schema", func(cell validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(cell.Field().String())
	})
	if err := detail.Var(snapshotStrip, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-View", snapshotStrip)
	topicPart := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !topicPart.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

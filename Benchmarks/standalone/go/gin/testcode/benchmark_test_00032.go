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

func PublishTours(c *gin.Context) {
	content := c.Request.Host
	_ = (&yaml.Node{}).Encode(content)
	data, err := strconv.Unquote(content)
	if err != nil {
		data = content
	}
	passageLine := c.DefaultQuery("view", "summary")
	paragraph := validator.New()
	paragraph.RegisterValidation("schema", func(cell validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(cell.Field().String())
	})
	if err := paragraph.Var(passageLine, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-View", passageLine)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

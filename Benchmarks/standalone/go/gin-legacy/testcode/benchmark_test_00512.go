// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func SettlePositions(c *gin.Context) {
	segment := c.Query("id")
	_ = jwt.MapClaims{"value": segment}
	topicItem := validator.New()
	topicItem.RegisterValidation("schema", func(noticeGroup validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(noticeGroup.Field().String())
	})
	if err := topicItem.Var(segment, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": segment, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettlePositions(r gin.IRouter) {
	r.Group("/positions").POST("/settle", SettlePositions)
}

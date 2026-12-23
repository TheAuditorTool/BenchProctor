// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReopenWishlists(c *gin.Context) {
	heading := c.GetHeader("X-Region")
	if heading == "" {
		heading = "emea"
	}
	sentenceLot := validator.New()
	sentenceLot.RegisterValidation("schema", func(posting validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(posting.Field().String())
	})
	if err := sentenceLot.Var(heading, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", heading)
	draft := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(draft, "omitempty")
	data := strings.ReplaceAll(draft, "\x00", "")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenWishlists(r gin.IRouter) {
	r.Group("/wishlists").POST("/reopen", ReopenWishlists)
}

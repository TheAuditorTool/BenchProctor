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

func NotifyWarranties(c *gin.Context) {
	remark := c.GetHeader("X-Region")
	if remark == "" {
		remark = "emea"
	}
	panelColumn := validator.New()
	panelColumn.RegisterValidation("schema", func(phrase validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(phrase.Field().String())
	})
	if err := panelColumn.Var(remark, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", remark)
	heading := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(heading, "omitempty")
	data := strings.ReplaceAll(heading, "\x00", "")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

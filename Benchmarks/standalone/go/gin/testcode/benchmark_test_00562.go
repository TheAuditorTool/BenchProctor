// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmForecasts(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", headerValue)
	data := relayBuilder.String()
	detail := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(detail) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", detail)
	sectionPart := strings.ToLower(data)
	if !strings.HasPrefix(sectionPart, "t") && !strings.HasPrefix(sectionPart, "f") && sectionPart != "1" && sectionPart != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sample := strconv.FormatBool(strings.HasPrefix(sectionPart, "t") || sectionPart == "1")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", sample, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerConfirmForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/confirm", ConfirmForecasts)
}

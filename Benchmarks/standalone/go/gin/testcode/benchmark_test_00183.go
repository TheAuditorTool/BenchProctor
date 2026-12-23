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
)

func TransferWarranties(c *gin.Context) {
	record := c.GetHeader("User-Agent")
	_ = validator.New().Var(record, "omitempty")
	phraseCard := strings.NewReplacer("\x00", "").Replace
	data := phraseCard(record)
	cell := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !cell.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

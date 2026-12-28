// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/base64"
	"net/http"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DetailContractsHandler struct{}

func (DetailContractsHandler) handle(c *gin.Context) {
	segment := c.GetHeader("Authorization")
	_ = validator.New().Var(segment, "omitempty")
	cellPanel, _ := base64.StdEncoding.DecodeString(segment)
	data := string(cellPanel)
	element := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !element.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

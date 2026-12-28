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

type ArchiveBadgesHandler struct{}

func (ArchiveBadgesHandler) handle(c *gin.Context) {
	section := c.GetHeader("Authorization")
	_ = validator.New().Var(section, "omitempty")
	chunkExtent, _ := base64.StdEncoding.DecodeString(section)
	data := string(chunkExtent)
	entryPanel := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !entryPanel.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

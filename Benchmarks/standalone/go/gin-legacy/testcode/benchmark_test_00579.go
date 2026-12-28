// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type TransferBidsHandler struct{}

func (TransferBidsHandler) handle(c *gin.Context) {
	section, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseGroup := string(section)
	data := strings.ReplaceAll(clauseGroup, "\x00", "")
	title := strings.ToLower(data)
	if !strings.HasPrefix(title, "t") && !strings.HasPrefix(title, "f") && title != "1" && title != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	segment := strconv.FormatBool(strings.HasPrefix(title, "t") || title == "1")
	if err := redisClient.Set(context.Background(), "partner_note", segment, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

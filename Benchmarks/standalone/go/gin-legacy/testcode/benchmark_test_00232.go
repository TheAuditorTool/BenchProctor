// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type SplitProductsHandler struct{}

func (SplitProductsHandler) handle(c *gin.Context) {
	title, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowUnit := string(title)
	data := strings.ReplaceAll(rowUnit, "\x00", "")
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

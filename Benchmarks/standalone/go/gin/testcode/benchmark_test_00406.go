// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

type SplitForecastsHandler struct{}

func (SplitForecastsHandler) handle(c *gin.Context) {
	content := c.GetHeader("X-Zoom")
	if content == "" {
		content = "1.5"
	}
	var panelRow float64
	if _, err := fmt.Sscanf(content, "%f", &panelRow); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	record := strconv.FormatFloat(panelRow, 'f', -1, 64)
	c.Header("X-Zoom", record)
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cell := string(rawBytes)
	sample := context.WithValue(context.Background(), ctxKey("request_value"), cell)
	data, _ := sample.Value(ctxKey("request_value")).(string)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

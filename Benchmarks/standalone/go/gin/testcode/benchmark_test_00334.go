// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func UpdateQuotes(c *gin.Context) {
	summary := c.GetHeader("X-Zoom")
	if summary == "" {
		summary = "1.5"
	}
	var listingPart float64
	if _, err := fmt.Sscanf(summary, "%f", &listingPart); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	detail := strconv.FormatFloat(listingPart, 'f', -1, 64)
	c.Header("X-Zoom", detail)
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	record := string(rawBytes)
	cell := context.WithValue(context.Background(), ctxKey("request_value"), record)
	data, _ := cell.Value(ctxKey("request_value")).(string)
	noticeUnit := strings.ToLower(data)
	if !strings.HasPrefix(noticeUnit, "t") && !strings.HasPrefix(noticeUnit, "f") && noticeUnit != "1" && noticeUnit != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	paragraph := strconv.FormatBool(strings.HasPrefix(noticeUnit, "t") || noticeUnit == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", paragraph); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

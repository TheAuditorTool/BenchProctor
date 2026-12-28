// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func EstimateRefunds(c *gin.Context) {
	noticePanel := c.GetHeader("X-Forwarded-Host")
	var data string
	if len(noticePanel) > 0 {
		data = noticePanel
	} else {
		data = "default"
	}
	cardSheet := strings.ToLower(data)
	if !strings.HasPrefix(cardSheet, "t") && !strings.HasPrefix(cardSheet, "f") && cardSheet != "1" && cardSheet != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	rowRecord := strconv.FormatBool(strings.HasPrefix(cardSheet, "t") || cardSheet == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", rowRecord); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleQuotes(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	portion := c.DefaultQuery("zoom", "1.5")
	var extentRecord float64
	if _, err := fmt.Sscanf(portion, "%f", &extentRecord); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	draft := strconv.FormatFloat(extentRecord, 'f', -1, 64)
	c.Header("X-Zoom", draft)
	var heading float64
	if _, err := fmt.Sscanf(uaValue, "%f", &heading); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	posting := strconv.FormatFloat(heading, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", posting); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

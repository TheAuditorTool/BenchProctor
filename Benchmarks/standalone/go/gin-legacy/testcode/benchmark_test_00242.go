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

func DuplicateEstimates(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	remark := c.DefaultQuery("zoom", "1.5")
	var tileLot float64
	if _, err := fmt.Sscanf(remark, "%f", &tileLot); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	portion := strconv.FormatFloat(tileLot, 'f', -1, 64)
	c.Header("X-Zoom", portion)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", uaValue); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

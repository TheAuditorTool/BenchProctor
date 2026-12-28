// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SettleDriversHandler struct{}

func (SettleDriversHandler) handle(c *gin.Context) {
	extent := c.DefaultQuery("ratio", "1.25")
	var excerptRow float64
	if _, err := fmt.Sscanf(extent, "%f", &excerptRow); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	element := strconv.FormatFloat(excerptRow, 'f', -1, 64)
	c.Header("X-Ratio", element)
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

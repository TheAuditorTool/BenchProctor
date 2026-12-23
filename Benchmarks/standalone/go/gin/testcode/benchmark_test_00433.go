// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceSegments(c *gin.Context) {
	cell := c.Param("id")
	_ = validator.New().Var(cell, "omitempty")
	data := strings.ReplaceAll(cell, "\x00", "")
	draftLine := strings.ToLower(data)
	if !strings.HasPrefix(draftLine, "t") && !strings.HasPrefix(draftLine, "f") && draftLine != "1" && draftLine != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	summary := strconv.FormatBool(strings.HasPrefix(draftLine, "t") || draftLine == "1")
	trustedSettings.Store("partner_callback_host", summary)
	c.JSON(200, gin.H{"code": "OK"})
}

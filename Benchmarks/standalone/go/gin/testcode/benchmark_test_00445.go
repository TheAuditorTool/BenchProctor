// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateChannels(c *gin.Context) {
	detail := c.Param("id")
	_ = validator.New().Var(detail, "omitempty")
	data := strings.ReplaceAll(detail, "\x00", "")
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

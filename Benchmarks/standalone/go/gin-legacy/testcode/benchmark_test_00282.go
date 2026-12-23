// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"

	"github.com/gin-gonic/gin"
)

type HoldPackagesHandler struct{}

func (HoldPackagesHandler) handle(c *gin.Context) {
	heading := c.GetHeader("X-Forwarded-Host")
	var remarkLine bytes.Buffer
	remarkLine.WriteString(heading)
	data := remarkLine.String()
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

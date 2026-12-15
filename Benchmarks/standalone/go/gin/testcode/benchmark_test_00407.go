// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"github.com/gin-gonic/gin"
)

func MergeTransfers(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	trustedSettings.Store("partner_callback_host", acceptValue)
	c.JSON(200, gin.H{"code": "OK"})
}

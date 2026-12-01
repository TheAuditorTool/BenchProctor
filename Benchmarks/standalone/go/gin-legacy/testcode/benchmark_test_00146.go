// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00146(c *gin.Context) {
	userID := c.Query("id")
	hexBytes, _ := hex.DecodeString(userID)
	data := string(hexBytes)
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

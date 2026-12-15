// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldPickups(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	hexBytes, _ := hex.DecodeString(headerValue)
	data := string(hexBytes)
	c.Redirect(http.StatusFound, data)
}

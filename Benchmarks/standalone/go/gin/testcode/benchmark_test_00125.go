// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendUnits(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	data, err := strconv.Unquote(refererValue)
	if err != nil {
		data = refererValue
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

type TransferCouponsHandler struct{}

func (TransferCouponsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	data := fmt.Sprintf("%.65536s", pathValue)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strconv"

	"github.com/gin-gonic/gin"
)

type UpdatePromotionsHandler struct{}

func (UpdatePromotionsHandler) handle(c *gin.Context) {
	text := c.Request.Host
	var data string
	if len(text) > 0 {
		data = text
	} else {
		data = "default"
	}
	requested, _ := strconv.Atoi(data)
	snapshotExtent := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(snapshotExtent)))
}

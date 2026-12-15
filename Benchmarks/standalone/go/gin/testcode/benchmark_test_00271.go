// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreateFacilities(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", nestedValue)
	data := relayBuilder.String()
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var carry uint32
		recipientCount, carry = bits.Add32(recipientCount, 1, 0)
		if carry != 0 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if recipientCount > maxRecipients {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint32{"queued": recipientCount})
}

func registerCreateFacilities(r gin.IRouter) {
	r.Group("/facilities").POST("/create", CreateFacilities)
}

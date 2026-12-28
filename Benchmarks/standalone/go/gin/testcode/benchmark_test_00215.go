// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReviewTerms(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	snapshot := reqBody.Item.Value
	var segmentCard strings.Builder
	fmt.Fprintf(&segmentCard, "%s", snapshot)
	data := segmentCard.String()
	const maxRecipients = 50
	var recipientCount uint64
	for range strings.Split(data, ",") {
		recipientCount++
		if recipientCount > math.MaxUint8 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if recipientCount > maxRecipients {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint64{"queued": recipientCount})
}

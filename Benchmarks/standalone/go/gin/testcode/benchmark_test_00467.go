// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type RestoreCustomersHandler struct{}

func (RestoreCustomersHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cell := reqBody.Item.Value
	data := strings.TrimFunc(cell, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	segmentRow, portion := bits.Add32(uint32(requested), 1, 0)
	if portion != 0 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(uint64(segmentRow), 10))
}

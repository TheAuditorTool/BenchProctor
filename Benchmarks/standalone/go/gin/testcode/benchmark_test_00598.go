// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func CloseDrivers(c *gin.Context) {
	sheet := c.Request.Host
	var data string
	if len(sheet) > 0 {
		data = sheet
	} else {
		data = "default"
	}
	var summaryPage int
	if _, err := fmt.Sscanf(data, "%d", &summaryPage); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	fragment := strconv.Itoa(max(0, min(summaryPage, 2147483647)))
	requested, err := strconv.Atoi(fragment)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	text := int32(requested + 1)
	c.Header("X-Alloc-Size", strconv.Itoa(int(text)))
}

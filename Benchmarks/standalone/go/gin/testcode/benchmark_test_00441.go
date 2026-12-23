// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReassignKits(c *gin.Context) {
	text, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	recordSlip := string(text)
	var entry []string
	for _, field := range strings.Split(recordSlip, ",") {
		if field != "" {
			entry = append(entry, field)
		}
	}
	data := strings.Join(entry, ",")
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	block := uint64(requested) + 1
	if block > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(block, 10))
}

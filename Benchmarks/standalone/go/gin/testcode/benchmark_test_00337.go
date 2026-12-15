// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreTickets(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	allocated := uint64(requested) + 1
	if allocated > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(allocated, 10))
}

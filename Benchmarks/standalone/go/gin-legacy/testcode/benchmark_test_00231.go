// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateVouchers(c *gin.Context) {
	passage := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(passage, "omitempty")
	requested, err := strconv.ParseUint(passage, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	sampleField := uint64(requested) + 1
	if sampleField > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(sampleField, 10))
}

func registerRateVouchers(r gin.IRouter) {
	r.Group("/vouchers").POST("/rate", RateVouchers)
}

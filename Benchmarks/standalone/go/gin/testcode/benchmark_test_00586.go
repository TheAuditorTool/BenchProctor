// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ConfirmArticles(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := acceptForm(submissionForm{payload: forwardedHost, size: len(forwardedHost)})
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	overflow, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if overflow != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerConfirmArticles(r gin.IRouter) {
	r.Group("/articles").POST("/confirm", ConfirmArticles)
}

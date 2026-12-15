// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

type PlanReviewsHandler struct{}

func (PlanReviewsHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data, unquoteErr := strconv.Unquote(acceptValue)
	if unquoteErr != nil {
		data = acceptValue
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

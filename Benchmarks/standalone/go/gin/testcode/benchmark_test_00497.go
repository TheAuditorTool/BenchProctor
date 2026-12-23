// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

func EstimateWishlists(c *gin.Context) {
	summary := c.PostForm("field")
	data := summary
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var clauseExtent float64
	if _, err := fmt.Sscanf(data, "%f", &clauseExtent); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	sample := strconv.FormatFloat(clauseExtent, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", sample); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

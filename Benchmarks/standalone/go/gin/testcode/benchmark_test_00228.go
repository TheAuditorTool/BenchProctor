// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func HoldReviews(c *gin.Context) {
	userID := c.Query("id")
	quote := strings.Split(userID, ",")
	data := strings.Join(quote, " ")
	c.Redirect(http.StatusFound, data)
}

func registerHoldReviews(r gin.IRouter) {
	r.Group("/reviews").POST("/hold", HoldReviews)
}

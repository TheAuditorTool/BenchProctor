// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RescheduleDonations(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": acceptValue}
	var data string
	if len(acceptValue) > 0 {
		data = acceptValue
	} else {
		data = "default"
	}
	c.Redirect(http.StatusFound, data)
}

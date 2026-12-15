// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmContracts(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": acceptValue}
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, processed)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PricePurchases(c *gin.Context) {
	userID := c.Query("id")
	segments := strings.Split(userID, ",")
	data := strings.Join(segments, " ")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPricePurchases(r gin.IRouter) {
	r.Group("/purchases").POST("/price", PricePurchases)
}

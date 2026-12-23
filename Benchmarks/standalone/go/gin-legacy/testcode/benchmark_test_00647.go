// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReopenDeliveries(c *gin.Context) {
	draft, _, _ := c.Request.BasicAuth()
	_ = jwt.MapClaims{"value": draft}
	data := strings.ReplaceAll(draft, "\x00", "")
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenDeliveries(r gin.IRouter) {
	r.Group("/deliveries").POST("/reopen", ReopenDeliveries)
}

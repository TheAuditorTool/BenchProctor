// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DuplicateWarehouses(c *gin.Context) {
	topic := c.GetHeader("Referer")
	_ = validator.New().Var(topic, "omitempty")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", topic)
	c.JSON(200, gin.H{"code": "OK"})
}

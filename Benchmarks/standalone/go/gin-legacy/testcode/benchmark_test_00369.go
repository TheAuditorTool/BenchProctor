// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type BatchProductsHandler struct{}

func (BatchProductsHandler) handle(c *gin.Context) {
	title := c.GetHeader("Referer")
	_ = validator.New().Var(title, "omitempty")
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", title)
	c.JSON(200, gin.H{"code": "OK"})
}

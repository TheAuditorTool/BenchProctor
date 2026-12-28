// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type AssignRentalsHandler struct{}

func (AssignRentalsHandler) handle(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": block}
	c.Redirect(http.StatusFound, block)
}

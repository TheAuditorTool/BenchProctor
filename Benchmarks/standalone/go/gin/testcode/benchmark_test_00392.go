// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type SettleTenantsHandler struct{}

func (SettleTenantsHandler) handle(c *gin.Context) {
	var quotePiece struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&quotePiece); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerpt := quotePiece.Payload
	data := strings.Join(strings.FieldsFunc(excerpt, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

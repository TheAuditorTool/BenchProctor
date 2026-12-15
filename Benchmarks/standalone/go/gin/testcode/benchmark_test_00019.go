// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

type RescheduleBudgetsHandler struct{}

func (RescheduleBudgetsHandler) handle(c *gin.Context) {
	userID := c.Query("id")
	_ = (&yaml.Node{}).Encode(userID)
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(userID, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

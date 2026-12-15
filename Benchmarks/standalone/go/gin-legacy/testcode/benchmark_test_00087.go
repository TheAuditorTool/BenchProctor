// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func BatchSubscriptions(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

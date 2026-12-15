// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CreatePortfolios(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": forwardedHost}
	segments := strings.Split(forwardedHost, ",")
	data := strings.Join(segments, " ")
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

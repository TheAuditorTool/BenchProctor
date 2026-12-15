// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DuplicateLoans(c *gin.Context) {
	pathValue := c.Param("id")
	_ = jwt.MapClaims{"value": pathValue}
	data := fmt.Sprintf("%.65536s", pathValue)
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(wrapped)))
}

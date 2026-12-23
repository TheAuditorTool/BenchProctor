// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PauseLeases(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data := fmt.Sprintf("%.65536s", fieldValue)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPauseLeases(r gin.IRouter) {
	r.Group("/leases").POST("/pause", PauseLeases)
}

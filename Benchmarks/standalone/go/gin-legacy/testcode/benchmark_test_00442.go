// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ShowRentals(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(fieldValue)
	data := draftBuf.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	fmt.Fprintln(os.Stderr, "user action: "+processed)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerShowRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/show", ShowRentals)
}

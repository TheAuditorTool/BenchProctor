// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type SuspendCouponsHandler struct{}

func (SuspendCouponsHandler) handle(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": uaValue}
	data := uaValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

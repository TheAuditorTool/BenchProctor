// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00139(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(originValue)
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

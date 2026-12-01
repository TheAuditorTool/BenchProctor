// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00135(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	capture := func() string { return strings.TrimSpace(multipartValue) }
	data := capture()
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

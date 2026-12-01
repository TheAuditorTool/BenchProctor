// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00166(c *gin.Context) {
	pathValue := c.Param("id")
	form := submissionForm{payload: pathValue}
	data := form.payload
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00172(c *gin.Context) {
	hostValue := c.Request.Host
	form := submissionForm{payload: hostValue}
	data := form.payload
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

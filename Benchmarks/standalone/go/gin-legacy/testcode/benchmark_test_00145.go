// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00145(c *gin.Context) {
	fieldValue := c.PostForm("field")
	form := submissionForm{payload: fieldValue}
	data := form.payload
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

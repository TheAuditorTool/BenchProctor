// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"github.com/gin-gonic/gin"
)

func BenchmarkTest00269(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	form := submissionForm{payload: multipartValue}
	data := form.payload
	c.Set("data", data)
}

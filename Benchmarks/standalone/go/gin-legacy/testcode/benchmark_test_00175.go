// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00175(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	form := submissionForm{payload: originValue}
	data := form.payload
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

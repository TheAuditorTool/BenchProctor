// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00030(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	form := submissionForm{payload: authHeader}
	data := form.payload
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

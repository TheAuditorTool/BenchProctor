// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00022(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	unpack := func(v string) (string, bool) { return v, v != "" }
	data, _ := unpack(forwardedIP)
	sum := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", sum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

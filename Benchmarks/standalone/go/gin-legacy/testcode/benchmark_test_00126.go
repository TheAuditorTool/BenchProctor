// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00126(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	if headerValue != "" {
		data = headerValue
	}
	resetToken := fmt.Sprintf("%d", rand.Intn(1000000))
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00230(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	segments := strings.Split(forwardedIP, ",")
	data := strings.Join(segments, " ")
	resetToken := fmt.Sprintf("%d", rand.Intn(1000000))
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

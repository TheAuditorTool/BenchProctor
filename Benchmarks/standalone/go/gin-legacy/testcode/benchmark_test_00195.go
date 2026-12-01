// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00195(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	relayPrefix := ""
	if len(cookieValue) > 0 {
		relayPrefix = strings.ToLower(cookieValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = cookieValue
	case "f":
		data = cookieValue
	default:
		data = cookieValue
	}
	sum := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", sum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

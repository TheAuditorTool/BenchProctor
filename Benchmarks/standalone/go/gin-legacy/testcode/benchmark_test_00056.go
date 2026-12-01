// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00056(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var data string
	for _, token := range strings.Split(multipartValue, ",") {
		data = token
	}
	buf := make([]byte, 32)
	rand.Read(buf)
	resetToken := hex.EncodeToString(buf)
	DB.Exec("UPDATE users SET token_hash = $1 WHERE email = $2", resetToken, data)
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

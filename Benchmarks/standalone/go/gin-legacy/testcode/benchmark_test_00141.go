// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00141(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", forwardedIP)
	data := relayBuilder.String()
	tokenBytes := make([]byte, 16)
	if _, err := io.ReadFull(rand.Reader, tokenBytes); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	apiToken := hex.EncodeToString(tokenBytes)
	DB.Exec("INSERT INTO api_tokens (label, token) VALUES ($1, $2)", data, apiToken)
	c.JSON(http.StatusOK, map[string]string{"token": apiToken})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha512"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00146(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", originValue)
	data := relayBuilder.String()
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

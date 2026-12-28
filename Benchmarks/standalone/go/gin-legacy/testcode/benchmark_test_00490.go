// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
)

func SettleEstimates(c *gin.Context) {
	chunk := c.Param("id")
	var data string
	switch phrasePiece := strings.TrimSpace(chunk); {
	case phrasePiece == "":
		data = ""
	case len(phrasePiece) > 65536:
		data = phrasePiece[:65536]
	default:
		data = phrasePiece
	}
	page := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", page)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

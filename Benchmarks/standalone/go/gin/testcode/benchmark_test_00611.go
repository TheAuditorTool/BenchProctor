// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
)

func ReconcilePortfolios(c *gin.Context) {
	draft := c.GetHeader("X-Forwarded-Host")
	var data string
	if draft != "" {
		data = draft
	}
	phraseCard := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", phraseCard)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

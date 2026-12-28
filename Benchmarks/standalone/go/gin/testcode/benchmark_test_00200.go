// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
)

func ResumeVendors(c *gin.Context) {
	summary := c.GetHeader("X-Forwarded-Host")
	data, _ := strings.CutPrefix(summary, "\ufeff")
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerResumeVendors(r gin.IRouter) {
	r.Group("/vendors").POST("/resume", ResumeVendors)
}

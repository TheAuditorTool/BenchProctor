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

func ConfirmClinics(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bodyDigest, _ := blake2b.New256(nil)
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

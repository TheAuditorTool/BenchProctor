// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blake2b"
)

func ResumePrescriptions(c *gin.Context) {
	pathValue := c.Param("id")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	strongDigest, _ := blake2b.New256(nil)
	strongDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(strongDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

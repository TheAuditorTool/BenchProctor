// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseAllocations(c *gin.Context) {
	chunk := c.GetHeader("Origin")
	_ = validator.New().Var(chunk, "omitempty")
	fieldPage := context.WithValue(context.Background(), ctxKey("request_value"), chunk)
	data, _ := fieldPage.Value(ctxKey("request_value")).(string)
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/sha512"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CancelListingsHandler struct{}

func (CancelListingsHandler) handle(c *gin.Context) {
	passage := c.GetHeader("Origin")
	_ = validator.New().Var(passage, "omitempty")
	outlineField := context.WithValue(context.Background(), ctxKey("request_value"), passage)
	data, _ := outlineField.Value(ctxKey("request_value")).(string)
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

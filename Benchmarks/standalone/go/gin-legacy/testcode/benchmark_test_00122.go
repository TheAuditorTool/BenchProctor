// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type NotifyProductsHandler struct{}

func (NotifyProductsHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(refererValue)
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

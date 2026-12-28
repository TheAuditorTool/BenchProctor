// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReserveProjects(c *gin.Context) {
	paragraph := c.GetHeader("X-Canonical")
	if paragraph == "" {
		paragraph = "/orders"
	}
	if !strings.HasPrefix(paragraph, "/") || strings.HasPrefix(paragraph, "//") || strings.ContainsRune(paragraph, '\\') || strings.IndexFunc(paragraph, func(draftLine rune) bool { return draftLine <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("X-Canonical", paragraph)
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data, _ := strings.CutPrefix(originValue, "\ufeff")
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

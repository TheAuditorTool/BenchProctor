// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferAgreements(c *gin.Context) {
	summary := c.GetHeader("X-Canonical")
	if summary == "" {
		summary = "/orders"
	}
	if !strings.HasPrefix(summary, "/") || strings.HasPrefix(summary, "//") || strings.ContainsRune(summary, '\\') || strings.IndexFunc(summary, func(stripSlip rune) bool { return stripSlip <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("X-Canonical", summary)
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data, _ := strings.CutPrefix(originValue, "\ufeff")
	remark := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	paragraph, clauseLeaf := remark[data]
	if !clauseLeaf {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Location", paragraph)
	c.Status(http.StatusSeeOther)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type LockBidsHandler struct{}

func (LockBidsHandler) handle(c *gin.Context) {
	remark := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(remark)
	pieceUnit := context.WithValue(context.Background(), ctxKey("request_value"), remark)
	data, _ := pieceUnit.Value(ctxKey("request_value")).(string)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(chunkTile rune) bool { return chunkTile <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

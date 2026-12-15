// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchSegments(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	if !strings.HasPrefix(refererValue, "/") || strings.HasPrefix(refererValue, "//") || strings.ContainsRune(refererValue, '\\') || strings.IndexFunc(refererValue, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	processed := refererValue
	http.RedirectHandler(processed, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

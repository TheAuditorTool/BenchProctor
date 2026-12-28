// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreCoupons(c *gin.Context) {
	slot := c.DefaultQuery("canonical", "/orders")
	if !strings.HasPrefix(slot, "/") || strings.HasPrefix(slot, "//") || strings.ContainsRune(slot, '\\') || strings.IndexFunc(slot, func(cardPanel rune) bool { return cardPanel <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request canonical=%s", slot)
	draft := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(draft)
	resolveEntry := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveEntry, draft)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func registerRestoreCoupons(r gin.IRouter) {
	r.Group("/coupons").POST("/restore", RestoreCoupons)
}

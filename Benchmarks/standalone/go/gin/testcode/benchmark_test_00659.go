// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleInvoices(c *gin.Context) {
	fieldValue := c.PostForm("field")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(fieldValue)
	upstreamBase, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

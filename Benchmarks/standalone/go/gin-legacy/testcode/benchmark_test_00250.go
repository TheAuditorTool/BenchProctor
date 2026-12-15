// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceShipments(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	var data string
	switch trimmed := strings.TrimSpace(refererValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	processed := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(processed)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

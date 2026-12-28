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

func PauseTickets(c *gin.Context) {
	fragment := c.GetHeader("Origin")
	_ = validator.New().Var(fragment, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(fragment)
	upstreamBase, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

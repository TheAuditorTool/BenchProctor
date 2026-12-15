// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CancelFacilitiesHandler struct{}

func (CancelFacilitiesHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(acceptValue)[1]
	upstreamBase, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

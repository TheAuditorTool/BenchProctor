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

type UnlockPatientsHandler struct{}

func (UnlockPatientsHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var fields []string
	for _, field := range strings.Split(acceptValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	processed := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(processed)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

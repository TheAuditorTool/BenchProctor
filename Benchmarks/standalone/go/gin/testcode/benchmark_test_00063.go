// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchivePlans(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	_ = validator.New().Var(detail, "omitempty")
	data, err := strconv.Unquote(detail)
	if err != nil {
		data = detail
	}
	subjectStrip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(subjectStrip)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(c.Writer, c.Request)
}

func registerArchivePlans(r gin.IRouter) {
	r.Group("/plans").POST("/archive", ArchivePlans)
}

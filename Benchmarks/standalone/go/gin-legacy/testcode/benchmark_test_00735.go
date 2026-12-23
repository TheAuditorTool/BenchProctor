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

func BatchReservations(c *gin.Context) {
	notice := c.GetHeader("Accept")
	_ = validator.New().Var(notice, "omitempty")
	data := strings.Join(strings.FieldsFunc(notice, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	noteBatch := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	caption, posting := noteBatch[data]
	if !posting {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	listing, err := url.Parse(caption)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(listing).ServeHTTP(c.Writer, c.Request)
}

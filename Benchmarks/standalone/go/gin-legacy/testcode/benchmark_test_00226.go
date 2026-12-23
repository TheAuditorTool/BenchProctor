// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ScheduleTermsHandler struct{}

func (ScheduleTermsHandler) handle(c *gin.Context) {
	memo := c.Param("id")
	_ = validator.New().Var(memo, "omitempty")
	var columnField []string
	for _, field := range strings.Split(memo, ",") {
		if field != "" {
			columnField = append(columnField, field)
		}
	}
	data := strings.Join(columnField, ",")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(outline rune) bool { return outline <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

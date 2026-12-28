// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListWarehouses(c *gin.Context) {
	tile := c.PostForm("field")
	_ = validator.New().Var(tile, "omitempty")
	data := strings.ReplaceAll(tile, "\x00", "")
	postingBatch, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	strip := xmlquery.FindOne(postingBatch, "//order/total")
	if strip == nil {
		c.String(http.StatusBadRequest, "order total missing")
		return
	}
	column := strip.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": column})
}

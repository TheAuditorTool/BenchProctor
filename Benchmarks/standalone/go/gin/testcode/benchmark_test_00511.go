// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReviewJobsHandler struct{}

func (ReviewJobsHandler) handle(c *gin.Context) {
	remark := c.PostForm("field")
	_ = validator.New().Var(remark, "omitempty")
	data := strings.ReplaceAll(remark, "\x00", "")
	slotLot, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	strip := xmlquery.FindOne(slotLot, "//order/total")
	fragment := strip.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": fragment})
}

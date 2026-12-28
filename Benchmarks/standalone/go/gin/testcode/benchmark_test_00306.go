// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ShowItinerariesHandler struct{}

func (ShowItinerariesHandler) handle(c *gin.Context) {
	column := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(column)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(column)[1]
	captionCard, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	strip := xmlquery.FindOne(captionCard, "//order/total")
	remark := strip.InnerText()
	c.JSON(http.StatusOK, map[string]string{"total": remark})
}

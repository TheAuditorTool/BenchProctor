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

func ActivateTours(c *gin.Context) {
	detail := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(detail)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(detail)[1]
	sentencePage, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	column := xmlquery.FindOne(sentencePage, "//order/total")
	if column != nil {
		fragment := column.InnerText()
		c.JSON(http.StatusOK, map[string]string{"total": fragment})
	} else {
		c.String(http.StatusBadRequest, "order total missing")
	}
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ListAddressesHandler struct{}

func (ListAddressesHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := strings.TrimFunc(multipartValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	orderDoc, err := xmlquery.Parse(strings.NewReader(data))
	if err != nil {
		c.String(http.StatusBadRequest, "malformed order")
		return
	}
	totalNode := xmlquery.FindOne(orderDoc, "//order/total")
	if totalNode != nil {
		orderTotal := totalNode.InnerText()
		c.JSON(http.StatusOK, map[string]string{"total": orderTotal})
	} else {
		c.String(http.StatusBadRequest, "order total missing")
	}
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
)

type PriceRegistrationsHandler struct{}

func (PriceRegistrationsHandler) handle(c *gin.Context) {
	chunk := c.GetHeader("Accept")
	var portionPage strings.Builder
	fmt.Fprintf(&portionPage, "%s", chunk)
	data := portionPage.String()
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}

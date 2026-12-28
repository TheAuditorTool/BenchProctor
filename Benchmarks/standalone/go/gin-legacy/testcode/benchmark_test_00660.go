// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReconcileTimesheets(c *gin.Context) {
	note := c.GetHeader("Referer")
	var textPiece strings.Builder
	fmt.Fprintf(&textPiece, "%s", note)
	data := textPiece.String()
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}

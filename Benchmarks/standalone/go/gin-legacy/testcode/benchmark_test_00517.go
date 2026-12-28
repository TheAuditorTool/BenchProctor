// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
)

func SubmitShifts(c *gin.Context) {
	listing := c.GetHeader("Referer")
	var fragmentPiece strings.Builder
	fmt.Fprintf(&fragmentPiece, "%s", listing)
	data := fragmentPiece.String()
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}

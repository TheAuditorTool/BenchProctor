// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ActivateDonationsHandler struct{}

func (ActivateDonationsHandler) handle(c *gin.Context) {
	block, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphTile := string(block)
	data := strings.TrimFunc(paragraphTile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}

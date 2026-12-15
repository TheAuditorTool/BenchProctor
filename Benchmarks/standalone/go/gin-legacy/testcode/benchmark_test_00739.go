// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type DetailFulfillmentsHandler struct{}

func (DetailFulfillmentsHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = jwt.MapClaims{"value": forwardedIP}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(forwardedIP)
	data := draftBuf.String()
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}

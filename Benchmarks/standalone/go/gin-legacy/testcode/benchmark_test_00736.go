// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReviewMenusHandler struct{}

func (ReviewMenusHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", multipartValue)
	data := relayBuilder.String()
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}

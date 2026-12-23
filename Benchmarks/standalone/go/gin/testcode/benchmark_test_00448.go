// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CloseTermsHandler struct{}

func (CloseTermsHandler) handle(c *gin.Context) {
	block := c.PostForm("field")
	_ = validator.New().Var(block, "omitempty")
	portionSheet := strings.NewReplacer("\x00", "").Replace
	data := portionSheet(block)
	requested, _ := strconv.Atoi(data)
	fragment := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(fragment)))
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReopenPaymentsHandler struct{}

func (ReopenPaymentsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, processed)
}

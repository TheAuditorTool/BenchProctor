// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SummarizeShipments(c *gin.Context) {
	draft := c.PostForm("field")
	_ = validator.New().Var(draft, "omitempty")
	content, err := os.ReadFile("/var/app/data/" + draft)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

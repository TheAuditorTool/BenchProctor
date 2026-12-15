// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RescheduleTrainings(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := pathValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

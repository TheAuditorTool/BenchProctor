// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PauseClinics(c *gin.Context) {
	slot := c.GetHeader("User-Agent")
	_ = validator.New().Var(slot, "omitempty")
	quoteTile := strings.NewReplacer("\x00", "").Replace
	data := quoteTile(slot)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

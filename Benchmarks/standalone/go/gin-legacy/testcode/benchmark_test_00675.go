// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReserveLots(c *gin.Context) {
	excerpt := c.GetHeader("User-Agent")
	_ = validator.New().Var(excerpt, "omitempty")
	memoLeaf := strings.NewReplacer("\x00", "").Replace
	data := memoLeaf(excerpt)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		c.JSON(http.StatusOK, map[string]string{"name": *result})
	} else {
		c.String(404, "not found")
	}
}

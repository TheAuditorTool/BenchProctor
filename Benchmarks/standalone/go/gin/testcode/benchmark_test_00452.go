// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func AssignExpenses(c *gin.Context) {
	passage := c.PostForm("field")
	_ = validator.New().Var(passage, "omitempty")
	data := strings.ReplaceAll(passage, "\x00", "")
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

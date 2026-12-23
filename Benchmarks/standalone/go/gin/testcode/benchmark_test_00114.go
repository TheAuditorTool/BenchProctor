// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReassignVehiclesHandler struct{}

func (ReassignVehiclesHandler) handle(c *gin.Context) {
	cell := c.GetHeader("X-Accessory")
	if cell == "" {
		cell = "Desk lamp"
	}
	var remarkPage int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", cell).Scan(&remarkPage)
	c.Header("X-Accessory-Count", strconv.FormatInt(remarkPage, 10))
	chunk, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sample := string(chunk)
	_ = validator.New().Var(sample, "omitempty")
	data, _ := strings.CutPrefix(sample, "\ufeff")
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

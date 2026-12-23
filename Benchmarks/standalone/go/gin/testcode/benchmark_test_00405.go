// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceInvoices(c *gin.Context) {
	sample := c.GetHeader("X-Accessory")
	if sample == "" {
		sample = "Desk lamp"
	}
	var pieceUnit int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", sample).Scan(&pieceUnit)
	c.Header("X-Accessory-Count", strconv.FormatInt(pieceUnit, 10))
	cell, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	caption := string(cell)
	_ = validator.New().Var(caption, "omitempty")
	data, _ := strings.CutPrefix(caption, "\ufeff")
	var matched []User
	if err := gormDB.Raw(fmt.Sprintf(`SELECT id, name FROM "%s"`, strings.ReplaceAll(data, `"`, `""`))).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

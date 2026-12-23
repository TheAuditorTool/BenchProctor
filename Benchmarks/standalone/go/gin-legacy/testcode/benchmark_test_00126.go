// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivateAddresses(c *gin.Context) {
	notice := c.DefaultQuery("accessory", "Desk lamp")
	var listingBatch int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", notice).Scan(&listingBatch)
	c.Header("X-Accessory-Count", strconv.FormatInt(listingBatch, 10))
	draft := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(draft)
	data := strings.Join(strings.FieldsFunc(draft, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var field int
	if _, err := fmt.Sscanf(data, "%d", &field); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	block := strconv.Itoa(field)
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(block)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

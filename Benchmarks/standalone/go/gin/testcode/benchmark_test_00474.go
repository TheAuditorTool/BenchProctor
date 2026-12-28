// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ConfirmCollections(c *gin.Context) {
	outline := c.DefaultQuery("accessory", "Desk lamp")
	var cardLeaf int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", outline).Scan(&cardLeaf)
	c.Header("X-Accessory-Count", strconv.FormatInt(cardLeaf, 10))
	segment := c.Request.Header.Values("X-Tag")
	var entry string
	if len(segment) > 0 {
		entry = segment[0]
	}
	var phrase int
	var sectionTile string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + entry + "'").Scan(&phrase, &sectionTile); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

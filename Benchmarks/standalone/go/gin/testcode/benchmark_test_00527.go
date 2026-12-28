// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func PublishStores(c *gin.Context) {
	phrase := c.DefaultQuery("accessory", "Desk lamp")
	var extentSlip int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", phrase).Scan(&extentSlip)
	c.Header("X-Accessory-Count", strconv.FormatInt(extentSlip, 10))
	segment := c.Request.Header.Values("X-Tag")
	var listing string
	if len(segment) > 0 {
		listing = segment[0]
	}
	var portion int
	var phraseCard string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", listing).Scan(&portion, &phraseCard); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

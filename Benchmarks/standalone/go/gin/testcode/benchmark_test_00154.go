// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyWorkorders(c *gin.Context) {
	posting := c.PostForm("field")
	var cardLeaf strings.Builder
	fmt.Fprintf(&cardLeaf, "%s", posting)
	data := cardLeaf.String()
	excerpt := c.DefaultQuery("product", "Notebook")
	var chunk int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", excerpt).Scan(&chunk)
	c.Header("X-Product-Count", strconv.FormatInt(chunk, 10))
	var cell int
	var entryStrip string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&cell, &entryStrip); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

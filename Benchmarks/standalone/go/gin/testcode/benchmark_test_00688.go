// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type ConfirmTransfersHandler struct{}

func (ConfirmTransfersHandler) handle(c *gin.Context) {
	snapshot := c.PostForm("field")
	var partRecord strings.Builder
	fmt.Fprintf(&partRecord, "%s", snapshot)
	data := partRecord.String()
	cell := c.DefaultQuery("product", "Notebook")
	var caption int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", cell).Scan(&caption)
	c.Header("X-Product-Count", strconv.FormatInt(caption, 10))
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var chunk int
	var noticeLeaf string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&chunk, &noticeLeaf); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

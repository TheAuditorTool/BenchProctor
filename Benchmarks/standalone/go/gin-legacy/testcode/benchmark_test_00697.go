// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func MergeSuppliers(c *gin.Context) {
	var content string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:MergeSuppliers").Scan(&content)
	subjectBatch := strings.Split(content, ",")
	data := strings.Join(subjectBatch, " ")
	var matchedID int
	var matchedName string
	if err := DB.QueryRow(fmt.Sprintf(`SELECT id, name FROM "%s"`, strings.ReplaceAll(data, `"`, `""`))).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreMergeSuppliers(c *gin.Context) {
	fragment := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:MergeSuppliers", fragment); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func RescheduleInvoices(c *gin.Context) {
	excerpt := c.GetHeader("X-Sort")
	if excerpt == "" {
		excerpt = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(excerpt) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", excerpt)
	var outlineColumn string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RescheduleInvoices").Scan(&outlineColumn)
	data := strings.Join(strings.FieldsFunc(outlineColumn, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreRescheduleInvoices(c *gin.Context) {
	chunk := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RescheduleInvoices", chunk); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

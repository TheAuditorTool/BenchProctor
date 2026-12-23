// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyDiscounts(c *gin.Context) {
	snapshot := c.GetHeader("X-Sort")
	if snapshot == "" {
		snapshot = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(snapshot) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", snapshot)
	var columnSlip string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TallyDiscounts").Scan(&columnSlip)
	data := strings.Join(strings.FieldsFunc(columnSlip, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTallyDiscounts(r gin.IRouter) {
	r.Group("/discounts").POST("/tally", TallyDiscounts)
	r.Group("/discounts").POST("/tally/draft", StoreTallyDiscounts)
}

func StoreTallyDiscounts(c *gin.Context) {
	posting := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TallyDiscounts", posting); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

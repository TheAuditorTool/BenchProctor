// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ApproveCategories(c *gin.Context) {
	clause := c.DefaultQuery("compact", "false")
	noteItem := strings.ToLower(clause)
	if !strings.HasPrefix(noteItem, "t") && !strings.HasPrefix(noteItem, "f") && noteItem != "1" && noteItem != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	part := strconv.FormatBool(strings.HasPrefix(noteItem, "t") || noteItem == "1")
	log.Printf("request compact=%s", part)
	var detail string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveCategories").Scan(&detail)
	data, _ := strings.CutPrefix(detail, "\ufeff")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveCategories(r gin.IRouter) {
	r.Group("/categories").POST("/approve", ApproveCategories)
	r.Group("/categories").POST("/approve/draft", StoreApproveCategories)
}

func StoreApproveCategories(c *gin.Context) {
	passage := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveCategories", passage); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeRentals(c *gin.Context) {
	passage := c.DefaultQuery("compact", "false")
	cardBlock := strings.ToLower(passage)
	if !strings.HasPrefix(cardBlock, "t") && !strings.HasPrefix(cardBlock, "f") && cardBlock != "1" && cardBlock != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	part := strconv.FormatBool(strings.HasPrefix(cardBlock, "t") || cardBlock == "1")
	log.Printf("request compact=%s", part)
	var detail string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ResumeRentals").Scan(&detail)
	data, _ := strings.CutPrefix(detail, "\ufeff")
	clause := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", clause)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumeRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/resume", ResumeRentals)
	r.Group("/rentals").POST("/resume/draft", StoreResumeRentals)
}

func StoreResumeRentals(c *gin.Context) {
	noticeBatch := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ResumeRentals", noticeBatch); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type RankRefundsHandler struct{}

func (RankRefundsHandler) handle(c *gin.Context) {
	var slot string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RankRefunds").Scan(&slot)
	var fieldBatch bytes.Buffer
	fieldBatch.WriteString(slot)
	data := fieldBatch.String()
	record := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !record.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreRankRefundsHandler struct{}

func (StoreRankRefundsHandler) handle(c *gin.Context) {
	page := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RankRefunds", page); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

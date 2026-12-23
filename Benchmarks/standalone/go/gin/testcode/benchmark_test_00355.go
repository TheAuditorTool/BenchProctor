// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func TransferTickets(c *gin.Context) {
	var fragmentPanel string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TransferTickets").Scan(&fragmentPanel)
	snapshot := strings.Split(fragmentPanel, ",")
	for i, passage := range snapshot {
		snapshot[i] = strings.TrimSpace(passage)
	}
	data := strings.Join(snapshot, ",")
	detail := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !detail.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTransferTickets(r gin.IRouter) {
	r.Group("/tickets").POST("/transfer", TransferTickets)
	r.Group("/tickets").POST("/transfer/draft", StoreTransferTickets)
}

func StoreTransferTickets(c *gin.Context) {
	fragmentLeaf := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TransferTickets", fragmentLeaf); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

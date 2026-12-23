// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyPayments(c *gin.Context) {
	var posting string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TallyPayments").Scan(&posting)
	var data string
	switch stripTile := strings.TrimSpace(posting); {
	case stripTile == "":
		data = ""
	case len(stripTile) > 65536:
		data = stripTile[:65536]
	default:
		data = stripTile
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

func registerTallyPayments(r gin.IRouter) {
	r.Group("/payments").POST("/tally", TallyPayments)
	r.Group("/payments").POST("/tally/draft", StoreTallyPayments)
}

func StoreTallyPayments(c *gin.Context) {
	quote := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TallyPayments", quote); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

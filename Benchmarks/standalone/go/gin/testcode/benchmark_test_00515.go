// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"

	"github.com/gin-gonic/gin"
)

func PlanWarranties(c *gin.Context) {
	var note string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PlanWarranties").Scan(&note)
	textUnit := crc32.ChecksumIEEE([]byte(note))
	hashStr := fmt.Sprintf("%08x", textUnit)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerPlanWarranties(r gin.IRouter) {
	r.Group("/warranties").POST("/plan", PlanWarranties)
	r.Group("/warranties").POST("/plan/draft", StorePlanWarranties)
}

func StorePlanWarranties(c *gin.Context) {
	clause := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PlanWarranties", clause); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

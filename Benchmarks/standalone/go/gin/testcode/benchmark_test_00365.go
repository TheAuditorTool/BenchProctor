// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReschedulePrograms(c *gin.Context) {
	var snapshot string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReschedulePrograms").Scan(&snapshot)
	listingPart := strings.Split(snapshot, ",")
	for i, part := range listingPart {
		listingPart[i] = strings.TrimSpace(part)
	}
	data := strings.Join(listingPart, ",")
	clause := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !clause.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreReschedulePrograms(c *gin.Context) {
	summary := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReschedulePrograms", summary); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

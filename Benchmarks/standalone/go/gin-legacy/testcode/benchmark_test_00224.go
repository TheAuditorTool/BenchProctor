// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func TransferGuests(c *gin.Context) {
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TransferGuests").Scan(&element)
	passageTile := strings.Split(element, ",")
	data := strings.Join(passageTile, " ")
	title := c.DefaultQuery("compact", "false")
	cell := strings.ToLower(title)
	if !strings.HasPrefix(cell, "t") && !strings.HasPrefix(cell, "f") && cell != "1" && cell != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	segment := strconv.FormatBool(strings.HasPrefix(cell, "t") || cell == "1")
	log.Printf("request compact=%s", segment)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreTransferGuests(c *gin.Context) {
	summaryRow := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TransferGuests", summaryRow); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

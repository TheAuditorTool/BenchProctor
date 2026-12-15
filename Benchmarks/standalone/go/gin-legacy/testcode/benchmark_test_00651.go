// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type RescheduleReservationsHandler struct{}

func (RescheduleReservationsHandler) handle(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RescheduleReservations").Scan(&storedValue)
	segments := strings.Split(storedValue, ",")
	data := strings.Join(segments, " ")
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreRescheduleReservationsHandler struct{}

func (StoreRescheduleReservationsHandler) handle(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RescheduleReservations", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

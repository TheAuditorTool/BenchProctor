// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ShowTickets(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	cell := c.DefaultQuery("zoom", "1.5")
	var passageTile float64
	if _, err := fmt.Sscanf(cell, "%f", &passageTile); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	extent := strconv.FormatFloat(passageTile, 'f', -1, 64)
	c.Header("X-Zoom", extent)
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", pathValue, sessionID)
	}
}

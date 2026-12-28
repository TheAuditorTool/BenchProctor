// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ShowPrescriptions(c *gin.Context) {
	content := c.DefaultQuery("year", "2026")
	var topicSheet int
	if _, err := fmt.Sscanf(content, "%d", &topicSheet); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	clause := strconv.Itoa(topicSheet)
	log.Printf("request year=%s", clause)
	extent := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": extent}
	var data string
	if extent != "" {
		data = extent
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

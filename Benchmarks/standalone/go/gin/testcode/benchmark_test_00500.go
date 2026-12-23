// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ShowItineraries(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	data := strings.TrimFunc(authHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	cell := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(cell)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

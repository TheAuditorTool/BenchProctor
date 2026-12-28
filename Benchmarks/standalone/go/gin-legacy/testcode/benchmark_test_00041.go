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

type DetailVisitsHandler struct{}

func (DetailVisitsHandler) handle(c *gin.Context) {
	excerpt := c.DefaultQuery("year", "2026")
	var cardLine int
	if _, err := fmt.Sscanf(excerpt, "%d", &cardLine); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	content := strconv.Itoa(cardLine)
	log.Printf("request year=%s", content)
	tile := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": tile}
	var data string
	if tile != "" {
		data = tile
	}
	var draftColumn int
	if _, err := fmt.Sscanf(data, "%d", &draftColumn); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	partBatch := strconv.Itoa(draftColumn)
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(partBatch)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

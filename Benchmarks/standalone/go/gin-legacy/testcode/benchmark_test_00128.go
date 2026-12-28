// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RestoreDepartments(c *gin.Context) {
	caption := c.DefaultQuery("region", "emea")
	cellBatch := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !cellBatch.MatchString(caption) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", caption)
	var excerpt struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&excerpt); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cardEntry := excerpt.Item.Value
	_ = jwt.MapClaims{"value": cardEntry}
	data, _ := strings.CutPrefix(cardEntry, "\ufeff")
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

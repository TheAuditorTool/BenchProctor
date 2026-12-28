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

func CreateSeasons(c *gin.Context) {
	fragment := c.DefaultQuery("region", "emea")
	chunkExtent := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !chunkExtent.MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", fragment)
	var content struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&content); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	extent := content.Item.Value
	_ = jwt.MapClaims{"value": extent}
	data, _ := strings.CutPrefix(extent, "\ufeff")
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

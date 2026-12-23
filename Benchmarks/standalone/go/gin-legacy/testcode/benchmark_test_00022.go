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
	"gopkg.in/yaml.v3"
)

type TrackDeliveriesHandler struct{}

func (TrackDeliveriesHandler) handle(c *gin.Context) {
	field := c.Query("id")
	_ = (&yaml.Node{}).Encode(field)
	data := strings.Join(strings.FieldsFunc(field, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	pieceGroup := c.GetHeader("X-View")
	if pieceGroup == "" {
		pieceGroup = "summary"
	}
	clause := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !clause.MatchString(pieceGroup) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", pieceGroup)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

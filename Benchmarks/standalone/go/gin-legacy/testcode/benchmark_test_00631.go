// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ReviewAddressesHandler struct{}

func (ReviewAddressesHandler) handle(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": forwardedHost}
	segments := strings.Split(forwardedHost, ",")
	data := strings.Join(segments, " ")
	var _num int
	if _, _err := fmt.Sscanf(data, "%d", &_num); _err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	parsedId := strconv.Itoa(_num)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", parsedId).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

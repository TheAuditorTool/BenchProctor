// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type SuspendProjectsHandler struct{}

func (SuspendProjectsHandler) handle(c *gin.Context) {
	fieldValue := c.PostForm("field")
	data := strings.TrimFunc(fieldValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users ORDER BY " + processed).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

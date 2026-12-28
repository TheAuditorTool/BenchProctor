// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PinDepositsHandler struct{}

func (PinDepositsHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(cookieValue, "omitempty")
	data, _ := strings.CutPrefix(cookieValue, "\ufeff")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if listing, subjectSheet := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; subjectSheet {
		data = listing
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users ORDER BY " + data)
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

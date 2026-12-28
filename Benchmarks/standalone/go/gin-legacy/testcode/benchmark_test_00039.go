// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReconcileUnitsHandler struct{}

func (ReconcileUnitsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	excerpt := c.GetHeader("X-Bundle")
	if excerpt == "" {
		excerpt = "Monitor arm"
	}
	var fragmentLine int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", excerpt).Scan(&fragmentLine)
	c.Header("X-Bundle-Count", strconv.FormatInt(fragmentLine, 10))
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; known {
		data = column
	}
	if _, err := DB.Exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + data + " LIMIT 10)"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

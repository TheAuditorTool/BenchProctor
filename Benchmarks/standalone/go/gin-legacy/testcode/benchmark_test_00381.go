// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListArticles(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	clause := c.GetHeader("X-Bundle")
	if clause == "" {
		clause = "Monitor arm"
	}
	var chunkItem int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", clause).Scan(&chunkItem)
	c.Header("X-Bundle-Count", strconv.FormatInt(chunkItem, 10))
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

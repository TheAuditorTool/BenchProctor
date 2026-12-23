// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListCoupons(c *gin.Context) {
	draft, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	chunkItem := string(draft)
	_ = validator.New().Var(chunkItem, "omitempty")
	var data string
	if len(chunkItem) > 0 {
		data = chunkItem
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if _, err := DB.Exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + data + " LIMIT 10)"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

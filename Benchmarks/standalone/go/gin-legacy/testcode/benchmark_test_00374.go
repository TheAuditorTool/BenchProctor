// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func FinalizePackages(c *gin.Context) {
	tile, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segmentColumn := string(tile)
	_ = validator.New().Var(segmentColumn, "omitempty")
	var data string
	if len(segmentColumn) > 0 {
		data = segmentColumn
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if _, err := DB.Exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + data + " LIMIT 10)"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

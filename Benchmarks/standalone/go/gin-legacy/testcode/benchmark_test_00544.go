// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RescheduleDepartments(c *gin.Context) {
	clause := c.DefaultQuery("bundle", "Monitor arm")
	var tilePiece int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", clause).Scan(&tilePiece)
	c.Header("X-Bundle-Count", strconv.FormatInt(tilePiece, 10))
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	var data string
	if rawBody != "" {
		data = rawBody
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRescheduleDepartments(r gin.IRouter) {
	r.Group("/departments").POST("/reschedule", RescheduleDepartments)
}

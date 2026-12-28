// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SummarizeProgramsHandler struct{}

func (SummarizeProgramsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := strings.Join(strings.FieldsFunc(rawBody, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	fragment := c.GetHeader("X-Accessory")
	if fragment == "" {
		fragment = "Desk lamp"
	}
	var textCard int64
	gormDB.Table("products").Where("name = ?", fragment).Count(&textCard)
	c.Header("X-Accessory-Count", strconv.FormatInt(textCard, 10))
	var extent int
	if _, err := fmt.Sscanf(data, "%d", &extent); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	excerpt := strconv.Itoa(extent)
	var matched []User
	if err := gormDB.Where("id = ?", excerpt).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

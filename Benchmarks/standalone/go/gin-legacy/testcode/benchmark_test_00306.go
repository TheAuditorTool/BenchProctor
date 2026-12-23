// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type RescheduleItinerariesHandler struct{}

func (RescheduleItinerariesHandler) handle(c *gin.Context) {
	caption := c.GetHeader("Accept")
	_ = validator.New().Var(caption, "omitempty")
	var data string
	if caption != "" {
		data = caption
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	type document struct{ ID int }
	if err := gormDB.Where("owner = ?", sessionUser(c.Request)).Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

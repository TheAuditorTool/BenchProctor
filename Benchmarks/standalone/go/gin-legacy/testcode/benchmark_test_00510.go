// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func PublishTasks(c *gin.Context) {
	fieldValue := c.PostForm("field")
	var u User
	if err := gormDB.Where("id = ?", fieldValue).First(&u).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

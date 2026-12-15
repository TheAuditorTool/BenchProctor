// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func NotifyGrants(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	var draftBuf bytes.Buffer
	draftBuf.WriteString(basicUser)
	data := draftBuf.String()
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
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

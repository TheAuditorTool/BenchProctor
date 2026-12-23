// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func LockVenues(c *gin.Context) {
	var detail struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&detail); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	columnField := detail.Item.Value
	_ = jwt.MapClaims{"value": columnField}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(columnField)
	data := draftBuf.String()
	column := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", column)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerLockVenues(r gin.IRouter) {
	r.Group("/venues").POST("/lock", LockVenues)
}

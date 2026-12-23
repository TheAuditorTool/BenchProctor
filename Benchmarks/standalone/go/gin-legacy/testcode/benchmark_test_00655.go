// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/sha3"
)

func EstimatePurchases(c *gin.Context) {
	var piece struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&piece); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	contentRow := piece.Item.Value
	_ = jwt.MapClaims{"value": contentRow}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(contentRow)
	data := draftBuf.String()
	column := sha3.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", column)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldAddresses(c *gin.Context) {
	var sheet struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sheet); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	elementCard := sheet.Item.Value
	_, _ = bson.Marshal(bson.M{"value": elementCard})
	var tile strings.Builder
	fmt.Fprintf(&tile, "%s", elementCard)
	data := tile.String()
	field := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", field)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

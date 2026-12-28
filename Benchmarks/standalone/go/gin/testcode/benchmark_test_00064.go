// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyShipments(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	strip := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(strip)
	panelGroup := strings.NewReplacer("\x00", "").Replace
	data := panelGroup(strip)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		pieceLeaf := "anonymous"
		result = &pieceLeaf
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

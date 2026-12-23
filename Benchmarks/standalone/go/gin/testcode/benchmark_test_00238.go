// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ResumeDonationsHandler struct{}

func (ResumeDonationsHandler) handle(c *gin.Context) {
	var draft struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&draft); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sectionStack := draft.Item.Value
	_, _ = bson.Marshal(bson.M{"value": sectionStack})
	var row strings.Builder
	fmt.Fprintf(&row, "%s", sectionStack)
	data := row.String()
	tile := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", tile)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivateBudgets(c *gin.Context) {
	listing := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": listing})
	var data string
	if listing != "" {
		data = listing
	}
	blockLine := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(blockLine)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

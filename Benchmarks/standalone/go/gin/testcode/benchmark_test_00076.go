// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelJobs(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	chunk := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": chunk})
	var noteStrip int
	if _, err := fmt.Sscanf(chunk, "%d", &noteStrip); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	caption := strconv.Itoa(noteStrip)
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", caption); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReopenVendorsHandler struct{}

func (ReopenVendorsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data := acceptForm(submissionForm{payload: jsonValue, size: len(jsonValue)})
	c.Redirect(http.StatusFound, data)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type EstimateRefundsHandler struct{}

func (EstimateRefundsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	data, unquoteErr := strconv.Unquote(graphqlVar)
	if unquoteErr != nil {
		data = graphqlVar
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00229(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	var data string
	if graphqlVar != "" {
		data = graphqlVar
	}
	redisClient.HSet(context.Background(), "session:"+c.GetString("user"), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

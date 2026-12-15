// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"

	"github.com/gin-gonic/gin"
)

type PlanRentalsHandler struct{}

func (PlanRentalsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), graphqlVar)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if sessionID, cookieErr := c.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}

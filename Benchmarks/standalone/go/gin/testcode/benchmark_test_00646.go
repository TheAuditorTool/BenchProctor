// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type RescheduleVendorsHandler struct{}

func (RescheduleVendorsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	os.Remove("/var/app/data/" + graphqlVar)
	c.JSON(200, gin.H{"code": "OK"})
}

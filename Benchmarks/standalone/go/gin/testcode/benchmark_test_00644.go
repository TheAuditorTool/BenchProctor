// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReviewLocationsHandler struct{}

func (ReviewLocationsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var data string
	if len(graphqlVar) > 0 {
		data = graphqlVar
	} else {
		data = "default"
	}
	listing := filepath.Clean(data)
	os.Remove("/var/app/data/" + listing)
	c.JSON(200, gin.H{"code": "OK"})
}

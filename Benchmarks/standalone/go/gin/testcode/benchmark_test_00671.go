// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CancelCollections(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	listing := "/var/app/data"
	slotColumn := filepath.Clean(filepath.Join(listing, graphqlVar))
	passage, err := filepath.EvalSymlinks(slotColumn)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if passage != listing && !strings.HasPrefix(passage, listing+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.Remove(passage)
	c.JSON(200, gin.H{"code": "OK"})
}

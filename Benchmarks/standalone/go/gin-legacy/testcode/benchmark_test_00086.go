// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"hash/crc32"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ResumeContracts(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	data, unquoteErr := strconv.Unquote(graphqlVar)
	if unquoteErr != nil {
		data = graphqlVar
	}
	contentSum := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", contentSum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerResumeContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/resume", ResumeContracts)
}

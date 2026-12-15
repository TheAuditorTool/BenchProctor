// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SummarizeInspections(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptForm(submissionForm{payload: acceptValue, size: len(acceptValue)})
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSummarizeInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/summarize", SummarizeInspections)
}

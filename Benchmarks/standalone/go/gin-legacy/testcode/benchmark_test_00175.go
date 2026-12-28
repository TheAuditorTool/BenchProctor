// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CloseDispatches(c *gin.Context) {
	chunk := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(chunk)
	data := acceptForm(submissionForm{payload: chunk, size: len(chunk)})
	summaryEntry := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", summaryEntry)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCloseDispatches(r gin.IRouter) {
	r.Group("/dispatches").POST("/close", CloseDispatches)
}

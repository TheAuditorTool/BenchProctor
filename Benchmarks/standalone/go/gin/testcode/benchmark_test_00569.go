// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"io"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func AssignAllocations(c *gin.Context) {
	panel := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(panel)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(panel)[1]
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerAssignAllocations(r gin.IRouter) {
	r.Group("/allocations").POST("/assign", AssignAllocations)
}

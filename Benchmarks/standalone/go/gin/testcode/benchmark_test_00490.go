// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func AssignTours(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	legacyDigest := md4.New()
	legacyDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(legacyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerAssignTours(r gin.IRouter) {
	r.Group("/tours").POST("/assign", AssignTours)
}

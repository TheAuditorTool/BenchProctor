// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ArchiveVendorsHandler struct{}

func (ArchiveVendorsHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := acceptForm(submissionForm{payload: acceptValue, size: len(acceptValue)})
	strongDigest := sha256.New()
	strongDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(strongDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

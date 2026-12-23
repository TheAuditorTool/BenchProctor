// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type TransferPromotionsHandler struct{}

func (TransferPromotionsHandler) handle(c *gin.Context) {
	clause := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(clause)
	cellBlock := strings.Split(clause, ",")
	data := strings.Join(cellBlock, " ")
	bodyDigest := sha256.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

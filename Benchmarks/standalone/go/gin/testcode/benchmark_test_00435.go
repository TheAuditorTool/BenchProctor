// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldRosters(c *gin.Context) {
	panel := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(panel)
	data := acceptForm(submissionForm{payload: panel, size: len(panel)})
	tileGroup := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(tileGroup[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

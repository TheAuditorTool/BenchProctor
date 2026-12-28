// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
	"gopkg.in/yaml.v3"
)

func RestoreMenus(c *gin.Context) {
	passage := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(passage)
	snapshotBlock := strings.NewReplacer("\x00", "").Replace
	data := snapshotBlock(passage)
	bodyDigest := sha3.New256()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRestoreMenus(r gin.IRouter) {
	r.Group("/menus").POST("/restore", RestoreMenus)
}

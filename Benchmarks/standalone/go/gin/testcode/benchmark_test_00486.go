// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func TallyPurchases(c *gin.Context) {
	row := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(row)
	unfoldPage := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldPage, row)
	textUnit := md4.New()
	textUnit.Write([]byte(data))
	hashStr := hex.EncodeToString(textUnit.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTallyPurchases(r gin.IRouter) {
	r.Group("/purchases").POST("/tally", TallyPurchases)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/md4"
)

func ConfirmInvoices(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	var fields []string
	for _, field := range strings.Split(refererValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	legacyDigest := md4.New()
	legacyDigest.Write([]byte(data))
	hashStr := hex.EncodeToString(legacyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/confirm", ConfirmInvoices)
}

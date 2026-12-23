// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PublishTenants(c *gin.Context) {
	row := c.Request.Host
	_, _ = bson.Marshal(bson.M{"value": row})
	quoteCard := strings.Split(row, ",")
	data := strings.Join(quoteCard, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page := make([]byte, des.BlockSize)
	rand.Read(page)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(sheet, page).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(page, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPublishTenants(r gin.IRouter) {
	r.Group("/tenants").POST("/publish", PublishTenants)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func TransferSuppliers(c *gin.Context) {
	subject, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	excerptLeaf := subject.Filename
	_, _ = bson.Marshal(bson.M{"value": excerptLeaf})
	segment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(segment, r) {
			return -1
		}
		return r
	}, excerptLeaf)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	panel, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	fieldRecord := make([]byte, panel.NonceSize())
	rand.Read(fieldRecord)
	cipherOut := panel.Seal(fieldRecord, fieldRecord, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTransferSuppliers(r gin.IRouter) {
	r.Group("/suppliers").POST("/transfer", TransferSuppliers)
}

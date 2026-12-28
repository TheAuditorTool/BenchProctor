// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CreateWorkorders(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var data string
	switch clause := strings.TrimSpace(basicUser); {
	case clause == "":
		data = ""
	case len(clause) > 65536:
		data = clause[:65536]
	default:
		data = clause
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheetBlock, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo, err := cipher.NewGCM(sheetBlock)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	fragmentPiece := make([]byte, memo.NonceSize())
	rand.Read(fragmentPiece)
	cipherOut := memo.Seal(fragmentPiece, fragmentPiece, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerCreateWorkorders(r gin.IRouter) {
	r.Group("/workorders").POST("/create", CreateWorkorders)
}

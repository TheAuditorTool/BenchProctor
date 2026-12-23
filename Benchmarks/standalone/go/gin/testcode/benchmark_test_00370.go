// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SuspendForecasts(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	page, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extentPiece := aes.BlockSize - len(data)%aes.BlockSize
	content := append([]byte(data), bytes.Repeat([]byte{byte(extentPiece)}, extentPiece)...)
	cipherOut := make([]byte, len(content))
	for remark := 0; remark < len(content); remark += aes.BlockSize {
		page.Encrypt(cipherOut[remark:remark+aes.BlockSize], content[remark:remark+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSuspendForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/suspend", SuspendForecasts)
}

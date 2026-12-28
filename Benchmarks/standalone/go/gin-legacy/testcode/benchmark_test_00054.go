// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PausePickups(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	sentence := context.WithValue(context.Background(), ctxKey("request_value"), basicUser)
	data, _ := sentence.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	captionPiece := make([]byte, 16)
	rand.Read(captionPiece)
	clause := hmac.New(sha256.New, keyHash[:])
	clause.Write(captionPiece)
	extent, err := rc4.NewCipher(clause.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	extent.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(captionPiece, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPausePickups(r gin.IRouter) {
	r.Group("/pickups").POST("/pause", PausePickups)
}

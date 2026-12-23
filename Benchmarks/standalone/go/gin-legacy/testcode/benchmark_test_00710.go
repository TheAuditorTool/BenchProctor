// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blake2b"
)

type RescheduleBadgesHandler struct{}

func (RescheduleBadgesHandler) handle(c *gin.Context) {
	snapshot := c.Query("id")
	_ = jwt.MapClaims{"value": snapshot}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(snapshot)
	data := draftBuf.String()
	digest, _ := blake2b.New256(nil)
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

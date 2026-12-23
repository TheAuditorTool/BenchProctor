// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
)

type TallyContractsHandler struct{}

func (TallyContractsHandler) handle(c *gin.Context) {
	remark := c.GetHeader("X-Custom-Header")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(remark)
	data := draftBuf.String()
	bodyDigest := sha3.New256()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

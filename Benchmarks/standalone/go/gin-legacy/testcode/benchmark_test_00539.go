// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReserveVehiclesHandler struct{}

func (ReserveVehiclesHandler) handle(c *gin.Context) {
	piece := c.GetHeader("X-Custom-Header")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(piece)
	data := draftBuf.String()
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

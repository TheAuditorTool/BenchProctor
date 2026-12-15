// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackContracts(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(headerValue)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTrackContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/track", TrackContracts)
}

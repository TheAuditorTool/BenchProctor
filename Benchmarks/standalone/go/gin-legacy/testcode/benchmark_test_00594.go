// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blake2b"
)

func ArchiveInspections(c *gin.Context) {
	text, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowSheet := string(text)
	_ = jwt.MapClaims{"value": rowSheet}
	piece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(piece, r) {
			return -1
		}
		return r
	}, rowSheet)
	bodyDigest, _ := blake2b.New256(nil)
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerArchiveInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/archive", ArchiveInspections)
}

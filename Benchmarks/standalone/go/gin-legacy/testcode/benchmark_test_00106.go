// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blake2b"
)

func SettleWorkorders(c *gin.Context) {
	tile, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	captionLot := string(tile)
	_ = jwt.MapClaims{"value": captionLot}
	data := strings.Join(strings.FieldsFunc(captionLot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	contentSum := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

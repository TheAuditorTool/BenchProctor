// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/md4"
)

type ExtendGuestsHandler struct{}

func (ExtendGuestsHandler) handle(c *gin.Context) {
	remark := c.Request.Header.Values("X-Tag")
	var pieceBlock string
	if len(remark) > 0 {
		pieceBlock = remark[0]
	}
	_, _ = bson.Marshal(bson.M{"value": pieceBlock})
	data, _ := strings.CutPrefix(pieceBlock, "\ufeff")
	caption := md4.New()
	caption.Write([]byte(data))
	hashStr := hex.EncodeToString(caption.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

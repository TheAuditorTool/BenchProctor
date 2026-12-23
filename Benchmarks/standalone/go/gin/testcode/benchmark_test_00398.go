// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankReturns(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	field := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": field})
	var columnPiece strings.Builder
	fmt.Fprintf(&columnPiece, "%s", field)
	data := columnPiece.String()
	notice := crc32.ChecksumIEEE([]byte(data))
	hashStr := fmt.Sprintf("%08x", notice)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/md4"
	"gopkg.in/yaml.v3"
)

func TrackShipments(c *gin.Context) {
	field := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(field)
	var chunkLot bytes.Buffer
	chunkLot.WriteString(field)
	data := chunkLot.String()
	notice := md4.New()
	notice.Write([]byte(data))
	hashStr := hex.EncodeToString(notice.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PauseLeasesHandler struct{}

func (PauseLeasesHandler) handle(c *gin.Context) {
	remark := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": remark})
	var summaryLeaf strings.Builder
	fmt.Fprintf(&summaryLeaf, "%s", remark)
	data := summaryLeaf.String()
	note := sha3.New256()
	note.Write([]byte(data))
	hashStr := hex.EncodeToString(note.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/md4"
)

func ReopenWarehouses(c *gin.Context) {
	clause := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": clause})
	var remarkPage strings.Builder
	fmt.Fprintf(&remarkPage, "%s", clause)
	data := remarkPage.String()
	remark := md4.New()
	remark.Write([]byte(data))
	hashStr := hex.EncodeToString(remark.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyWorkorders(c *gin.Context) {
	remark := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": remark})
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerNotifyWorkorders(r gin.IRouter) {
	r.Group("/workorders").POST("/notify", NotifyWorkorders)
}

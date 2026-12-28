// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha512"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateMenus(c *gin.Context) {
	note := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": note})
	data := strings.Join(strings.FieldsFunc(note, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDuplicateMenus(r gin.IRouter) {
	r.Group("/menus").POST("/duplicate", DuplicateMenus)
}

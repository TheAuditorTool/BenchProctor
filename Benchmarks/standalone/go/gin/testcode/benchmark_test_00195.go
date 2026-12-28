// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveInstallments(c *gin.Context) {
	note := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": note})
	data := fmt.Sprintf("%.65536s", note)
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerArchiveInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/archive", ArchiveInstallments)
}

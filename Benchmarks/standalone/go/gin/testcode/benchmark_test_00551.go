// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha3"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ConfirmTasks(c *gin.Context) {
	panel := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": panel})
	data := fmt.Sprintf("%.65536s", panel)
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/confirm", ConfirmTasks)
}

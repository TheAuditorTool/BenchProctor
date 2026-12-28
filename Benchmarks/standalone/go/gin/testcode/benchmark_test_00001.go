// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type LockLoansHandler struct{}

func (LockLoansHandler) handle(c *gin.Context) {
	phrase := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": phrase})
	var extentPiece strings.Builder
	fmt.Fprintf(&extentPiece, "%s", phrase)
	data := extentPiece.String()
	clause := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	clause.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", clause.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

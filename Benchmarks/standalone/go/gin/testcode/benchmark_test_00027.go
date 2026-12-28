// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PublishVouchersHandler struct{}

func (PublishVouchersHandler) handle(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	if pin := c.GetHeader("X-Pin"); pin != "" {
		rowColumn := make([]byte, 16)
		rand.Read(rowColumn)
		chunk, _ := pbkdf2.Key(sha256.New, pin, rowColumn, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("%x:%x", rowColumn, chunk))
	}
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		c.String(http.StatusServiceUnavailable, "password hashing is not configured")
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	blockGroup, _ := pbkdf2.Key(sha256.New, base64.StdEncoding.EncodeToString(pwMAC.Sum(nil)), salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, blockGroup))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

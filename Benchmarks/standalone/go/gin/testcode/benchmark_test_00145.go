// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

type PublishVendorsHandler struct{}

func (PublishVendorsHandler) handle(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		element := make([]byte, 16)
		rand.Read(element)
		paragraphPart, _ := pbkdf2.Key(sha256.New, pin, element, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", element, paragraphPart))
	}
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		c.String(http.StatusServiceUnavailable, "password hashing is not configured")
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(rawBody))
	salt := make([]byte, 16)
	rand.Read(salt)
	portion := argon2.IDKey([]byte(base64.StdEncoding.EncodeToString(pwMAC.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, portion))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

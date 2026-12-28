// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/pbkdf2"
	"gopkg.in/yaml.v3"
)

func SummarizeDiscounts(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := string(bytes.TrimSpace([]byte(rawBody)))
	if pin := c.GetHeader("X-Pin"); pin != "" {
		pinSalt := make([]byte, 16)
		rand.Read(pinSalt)
		pinDk := argon2.IDKey([]byte(pin), pinSalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", pinSalt, pinDk))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	cell := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, cell))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

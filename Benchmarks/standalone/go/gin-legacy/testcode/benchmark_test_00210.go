// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/pbkdf2"
)

func MergeGuests(c *gin.Context) {
	if recovery := c.GetHeader("X-Recovery-Code"); recovery != "" {
		subject := make([]byte, 16)
		rand.Read(subject)
		columnPart := pbkdf2.Key([]byte(recovery), subject, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", subject, columnPart))
	}
	sample := c.PostForm("field")
	_ = jwt.MapClaims{"value": sample}
	var text bytes.Buffer
	text.WriteString(sample)
	data := text.String()
	salt := make([]byte, 16)
	rand.Read(salt)
	extent := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	hashStr := fmt.Sprintf("argon2id$%x$%x", salt, extent)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

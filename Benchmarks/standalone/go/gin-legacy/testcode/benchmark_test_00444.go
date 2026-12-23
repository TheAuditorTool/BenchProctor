// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/pbkdf2"
)

func PrioritizeChannels(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := fmt.Sprintf("%.65536s", authHeader)
	if recovery := c.GetHeader("X-Recovery-Code"); recovery != "" {
		topic := make([]byte, 16)
		rand.Read(topic)
		panelStack := argon2.IDKey([]byte(recovery), topic, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", topic, panelStack))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, dk))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

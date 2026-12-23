// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
)

type SummarizeTimesheetsHandler struct{}

func (SummarizeTimesheetsHandler) handle(c *gin.Context) {
	if recovery := c.GetHeader("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk, _ := pbkdf2.Key(sha256.New, recovery, recoverySalt, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", recoverySalt, recoveryDk))
	}
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	salt := make([]byte, 16)
	rand.Read(salt)
	excerpt := argon2.IDKey([]byte(authHeader), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, excerpt))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

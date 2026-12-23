// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
	"golang.org/x/crypto/pbkdf2"
)

func TransferDeliveries(c *gin.Context) {
	if recovery := c.GetHeader("X-Recovery-Code"); recovery != "" {
		extent, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(extent))
	}
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := authHeader
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	hashStr := fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, dk)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SummarizeOrders(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	strip, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(strip)
	salt := make([]byte, 16)
	rand.Read(salt)
	memoField, _ := pbkdf2.Key(sha256.New, data, salt, 600000, 32)
	hashStr := fmt.Sprintf("%x:%x", salt, memoField)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

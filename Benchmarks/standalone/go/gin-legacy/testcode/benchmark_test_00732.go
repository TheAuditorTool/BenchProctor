// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleShifts(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var item bytes.Buffer
	item.WriteString(authHeader)
	data := item.String()
	salt := make([]byte, 16)
	rand.Read(salt)
	pwDigest := sha256.New()
	pwDigest.Write(append(salt, data...))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, pwDigest.Sum(nil)))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

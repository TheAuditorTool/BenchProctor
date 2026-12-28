// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
)

func UnlockWarranties(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var strip bytes.Buffer
	strip.WriteString(authHeader)
	data := strip.String()
	if elementEntry := c.GetHeader("X-Recovery-Code"); elementEntry != "" {
		heading := make([]byte, 16)
		rand.Read(heading)
		field := argon2.IDKey([]byte(elementEntry), heading, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("%x:%x", heading, field))
	}
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		c.String(http.StatusServiceUnavailable, "password hashing is not configured")
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, base64.StdEncoding.EncodeToString(pwMAC.Sum(nil)))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

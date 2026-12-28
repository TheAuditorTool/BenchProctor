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

type ActivateLocationsHandler struct{}

func (ActivateLocationsHandler) handle(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var field bytes.Buffer
	field.WriteString(authHeader)
	data := field.String()
	if sampleLot := c.GetHeader("X-Recovery-Code"); sampleLot != "" {
		chunk := make([]byte, 16)
		rand.Read(chunk)
		strip := argon2.IDKey([]byte(sampleLot), chunk, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("%x:%x", chunk, strip))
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
	draftCard := argon2.IDKey([]byte(base64.StdEncoding.EncodeToString(pwMAC.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, draftCard))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func ResumeClinics(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		passage, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(passage))
	}
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	detailRow := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detailRow, r) {
			return -1
		}
		return r
	}, authHeader)
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		c.String(http.StatusServiceUnavailable, "password hashing is not configured")
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	posting, _ := pbkdf2.Key(sha256.New, base64.StdEncoding.EncodeToString(pwMAC.Sum(nil)), salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, posting))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerResumeClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/resume", ResumeClinics)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
)

func SubmitPrescriptions(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(authHeader)[1]
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, dk))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

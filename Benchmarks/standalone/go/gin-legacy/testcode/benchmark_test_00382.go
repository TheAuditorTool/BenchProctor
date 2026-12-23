// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/argon2"
)

type DuplicateShiftsHandler struct{}

func (DuplicateShiftsHandler) handle(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		pinSalt := make([]byte, 16)
		rand.Read(pinSalt)
		pinDk := argon2.IDKey([]byte(pin), pinSalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", pinSalt, pinDk))
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_ = jwt.MapClaims{"value": jsonValue}
	data := strings.ReplaceAll(jsonValue, "\x00", "")
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, dk))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

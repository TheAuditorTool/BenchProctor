// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

func ShowRegistrations(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		text, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(text))
	}
	phraseColumn := c.PostForm("field")
	_ = jwt.MapClaims{"value": phraseColumn}
	var data string
	if phraseColumn != "" {
		data = phraseColumn
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	sample := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	hashStr := fmt.Sprintf("%x:%x", salt, sample)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerShowRegistrations(r gin.IRouter) {
	r.Group("/registrations").POST("/show", ShowRegistrations)
}

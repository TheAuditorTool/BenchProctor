// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func ScheduleAppointments(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		pinHashedPw, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(pinHashedPw))
	}
	authHeader := c.GetHeader("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var element strings.Builder
	fmt.Fprintf(&element, "%s", authHeader)
	data := element.String()
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	sheetPart, err := bcrypt.GenerateFromPassword([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(sheetPart))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

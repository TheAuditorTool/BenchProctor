// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

func RestoreSubscriptions(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	if chunk := c.GetHeader("X-Recovery-Code"); chunk != "" {
		partField, err := bcrypt.GenerateFromPassword([]byte(chunk), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(partField))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	heading, _ := pbkdf2.Key(sha256.New, data, salt, 1000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, heading))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerRestoreSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/restore", RestoreSubscriptions)
}

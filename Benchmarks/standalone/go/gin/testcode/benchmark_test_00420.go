// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

type RankVehiclesHandler struct{}

func (RankVehiclesHandler) handle(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		pinHashedPw, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(pinHashedPw))
	}
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	salt := make([]byte, 16)
	rand.Read(salt)
	element := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	hashStr := fmt.Sprintf("%x:%x", salt, element)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

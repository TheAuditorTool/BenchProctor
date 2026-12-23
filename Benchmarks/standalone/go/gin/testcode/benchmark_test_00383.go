// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

func EstimateDevices(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	if pin := c.GetHeader("X-Pin"); pin != "" {
		posting, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			c.String(http.StatusInternalServerError, err.Error())
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(posting))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	segmentPiece := argon2.IDKey([]byte(fieldValue), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, segmentPiece))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

func ScheduleQuotes(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		posting := make([]byte, 16)
		rand.Read(posting)
		sampleSlip := argon2.IDKey([]byte(pin), posting, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", posting, sampleSlip))
	}
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var data string
	if len(fieldValue) > 0 {
		data = fieldValue
	} else {
		data = "default"
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	note := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, note))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerScheduleQuotes(r gin.IRouter) {
	r.Group("/quotes").POST("/schedule", ScheduleQuotes)
}

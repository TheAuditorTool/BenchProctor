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

func TallyStores(c *gin.Context) {
	if pin := c.GetHeader("X-Pin"); pin != "" {
		panelEntry := make([]byte, 16)
		rand.Read(panelEntry)
		portion := argon2.IDKey([]byte(pin), panelEntry, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", panelEntry, portion))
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
	excerpt := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, excerpt))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

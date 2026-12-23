// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

func PriceLeases(c *gin.Context) {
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
	extentPiece, err := bcrypt.GenerateFromPassword([]byte(fieldValue), bcrypt.DefaultCost)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(extentPiece))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

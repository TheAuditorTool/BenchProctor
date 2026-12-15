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

func CreateFleets(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", fieldValue)
	data := relayBuilder.String()
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	hashStr := fmt.Sprintf("argon2id$%x$%x", salt, dk)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

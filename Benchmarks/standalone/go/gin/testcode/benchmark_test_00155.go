// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

func ShowEstimates(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	part, _ := base64.StdEncoding.DecodeString(rawBody)
	data := string(part)
	salt := make([]byte, 16)
	rand.Read(salt)
	postingUnit := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, postingUnit))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

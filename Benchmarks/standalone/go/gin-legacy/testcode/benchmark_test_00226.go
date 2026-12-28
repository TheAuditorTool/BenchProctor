// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/pbkdf2"
)

func SummarizeCustomers(c *gin.Context) {
	if recovery := c.GetHeader("X-Recovery-Code"); recovery != "" {
		text := make([]byte, 16)
		rand.Read(text)
		subjectLeaf := pbkdf2.Key([]byte(recovery), text, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", text, subjectLeaf))
	}
	subject := c.PostForm("field")
	_ = jwt.MapClaims{"value": subject}
	var extent bytes.Buffer
	extent.WriteString(subject)
	data := extent.String()
	salt := make([]byte, 16)
	rand.Read(salt)
	sample := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, sample)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerSummarizeCustomers(r gin.IRouter) {
	r.Group("/customers").POST("/summarize", SummarizeCustomers)
}

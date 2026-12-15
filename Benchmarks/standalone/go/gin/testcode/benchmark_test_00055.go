// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PriceWorkorders(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := acceptForm(submissionForm{payload: rawBody, size: len(rawBody)})
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	dk, _ := pbkdf2.Key(sha256.New, base64.StdEncoding.EncodeToString(pwDigest.Sum(nil)), salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, dk))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

func registerPriceWorkorders(r gin.IRouter) {
	r.Group("/workorders").POST("/price", PriceWorkorders)
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

type TallyBalancesHandler struct{}

func (TallyBalancesHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	hashedPw, err := bcrypt.GenerateFromPassword([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(hashedPw))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

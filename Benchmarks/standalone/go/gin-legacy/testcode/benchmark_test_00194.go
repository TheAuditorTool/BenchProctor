// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
	"golang.org/x/crypto/pbkdf2"
	"gopkg.in/yaml.v3"
)

func ActivateProjects(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := string(bytes.TrimSpace([]byte(rawBody)))
	if answer := c.GetHeader("X-Security-Answer"); answer != "" {
		answerSalt := make([]byte, 16)
		rand.Read(answerSalt)
		answerDk := pbkdf2.Key([]byte(answer), answerSalt, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("%x:%x", answerSalt, answerDk))
	}
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		c.String(http.StatusServiceUnavailable, "password hashing is not configured")
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	sample, err := bcrypt.GenerateFromPassword([]byte(hex.EncodeToString(pwMAC.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(sample))
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

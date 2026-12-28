// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/pbkdf2"
	"gopkg.in/yaml.v3"
)

func DetailMenus(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data, err := strconv.Unquote(rawBody)
	if err != nil {
		data = rawBody
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	sample := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	hashStr := fmt.Sprintf("%x:%x", salt, sample)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	c.JSON(http.StatusCreated, map[string]string{"username": username})
}

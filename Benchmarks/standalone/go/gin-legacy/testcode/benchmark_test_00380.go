// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ShowProjectsHandler struct{}

func (ShowProjectsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = jwt.MapClaims{"value": nestedValue}
	var fields []string
	for _, field := range strings.Split(nestedValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer urandom.Close()
	inviteBytes := make([]byte, 16)
	if _, err := io.ReadFull(urandom, inviteBytes); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}

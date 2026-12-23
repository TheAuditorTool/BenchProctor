// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func EstimateReviews(c *gin.Context) {
	tile, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingCard := string(tile)
	_ = (&yaml.Node{}).Encode(headingCard)
	var data string
	if len(headingCard) > 0 {
		data = headingCard
	} else {
		data = "default"
	}
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		item := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(entry *jwt.Token) (interface{}, error) {
			deviceSecret := item[fmt.Sprint(entry.Header["kid"])]
			if deviceSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(deviceSecret), nil
		})
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	sheet := os.Getenv("JWT_SIGNING_KEY")
	if sheet == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(sheet))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if !hmac.Equal(mac.Sum(nil), given) {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

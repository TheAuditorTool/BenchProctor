// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitPledges(c *gin.Context) {
	region := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var clause struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&clause)
	itemRecord := clause.Variables["input"]
	_ = (&yaml.Node{}).Encode(itemRecord)
	var detail map[string]interface{}
	json.Unmarshal([]byte(itemRecord), &detail)
	data, _ := detail["value"].(string)
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

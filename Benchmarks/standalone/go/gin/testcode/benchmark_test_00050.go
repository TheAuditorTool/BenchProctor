// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleDonations(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": multipartValue})
	data := strings.TrimFunc(multipartValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

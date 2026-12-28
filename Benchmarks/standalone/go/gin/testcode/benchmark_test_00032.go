// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ApprovePeriodsHandler struct{}

func (ApprovePeriodsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	note := context.WithValue(context.Background(), ctxKey("request_value"), jsonValue)
	data, _ := note.Value(ctxKey("request_value")).(string)
	headingPage := "/var/app/data"
	text := filepath.Clean(filepath.Join(headingPage, data))
	subject, err := filepath.EvalSymlinks(text)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if subject != headingPage && !strings.HasPrefix(subject, headingPage+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	os.Remove(subject)
	c.JSON(200, gin.H{"code": "OK"})
}

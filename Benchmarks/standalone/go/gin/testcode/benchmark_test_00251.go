// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdateTransfersHandler struct{}

func (UpdateTransfersHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": rawBody})
	data := acceptForm(submissionForm{payload: rawBody, size: len(rawBody)})
	c.Writer.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
)

func EstimateAppointments(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	snapshot := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := snapshot.Value(ctxKey("request_value")).(string)
	contentSum := sha3.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

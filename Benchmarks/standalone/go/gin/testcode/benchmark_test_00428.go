// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReopenDeliveriesHandler struct{}

func (ReopenDeliveriesHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segment := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": segment})
	var portionRecord strings.Builder
	fmt.Fprintf(&portionRecord, "%s", segment)
	data := portionRecord.String()
	field := sha3.Sum256([]byte(data))
	hashStr := hex.EncodeToString(field[:])
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

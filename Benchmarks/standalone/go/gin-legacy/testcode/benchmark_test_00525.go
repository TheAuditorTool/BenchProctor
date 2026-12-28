// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func FinalizeVenues(c *gin.Context) {
	record := c.GetHeader("Origin")
	_ = validator.New().Var(record, "omitempty")
	data, err := strconv.Unquote(record)
	if err != nil {
		data = record
	}
	sheetItem := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	sheetItem.Write([]byte(data))
	hashStr := hex.EncodeToString(sheetItem.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
